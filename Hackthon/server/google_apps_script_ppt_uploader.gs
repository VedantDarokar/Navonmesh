/**
 * NAVONMESH 2027 — Google Apps Script PPT Uploader (5 TB Google Drive)
 *
 * HOW TO DEPLOY (takes ~2 minutes):
 * 1. Go to https://script.google.com (signed in with your 5 TB Google account)
 * 2. Click "New project", paste this entire file into Code.gs, and save.
 * 3. Create a folder in your Google Drive (e.g. "Navonmesh 2027 PPTs") and copy its Folder ID
 *    from the URL: https://drive.google.com/drive/folders/<FOLDER_ID>
 * 4. Optional: Set DEFAULT_FOLDER_ID below (or pass it via GOOGLE_DRIVE_PPT_FOLDER_ID in server/.env).
 * 5. Set SHARED_SECRET below to match GOOGLE_APPS_SCRIPT_PPT_SECRET in server/.env.
 * 6. Click "Deploy" -> "New deployment" -> Type: "Web app"
 *    - Execute as: "Me (your 5 TB Google account)"
 *    - Who has access: "Anyone"
 * 7. Click Deploy, authorize Drive access, and copy the Web App URL into
 *    GOOGLE_APPS_SCRIPT_PPT_URL in Hackthon/server/.env.
 */

const SHARED_SECRET = 'CHANGE_ME_TO_A_STRONG_SECRET';
const DEFAULT_FOLDER_ID = ''; // Optional: paste your root Google Drive Folder ID here

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents || '{}');

    if (SHARED_SECRET && payload.secret !== SHARED_SECRET) {
      return jsonResponse({ success: false, error: 'Unauthorized secret' });
    }

    const folderId = payload.folderId || DEFAULT_FOLDER_ID;
    const rootFolder = folderId
      ? DriveApp.getFolderById(folderId)
      : getOrCreateSubfolder(DriveApp.getRootFolder(), 'Navonmesh 2027 PPTs');

    const eventFolderName = sanitizeName(payload.eventFolder || 'General');
    const eventFolder = getOrCreateSubfolder(rootFolder, eventFolderName);

    const bytes = Utilities.base64Decode(payload.base64Data);
    const mimeType = payload.mimeType || 'application/vnd.openxmlformats-officedocument.presentationml.presentation';
    const cleanFileName = buildDriveFileName(payload.teamId, payload.teamName, payload.fileName);

    const blob = Utilities.newBlob(bytes, mimeType, cleanFileName);
    const file = eventFolder.createFile(blob);

    // Allow organizers/judges with link to view the presentation
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

    // Trash previous submission if team re-uploaded a newer PPT
    if (payload.previousFileId) {
      try {
        const oldFile = DriveApp.getFileById(payload.previousFileId);
        oldFile.setTrashed(true);
      } catch (ignore) {
        // Ignore if old file was already deleted or inaccessible
      }
    }

    return jsonResponse({
      success: true,
      fileId: file.getId(),
      fileName: file.getName(),
      fileSize: file.getSize(),
      viewUrl: file.getUrl(),
      downloadUrl: 'https://drive.google.com/uc?export=download&id=' + file.getId()
    });
  } catch (err) {
    return jsonResponse({ success: false, error: err.message || String(err) });
  }
}

function getOrCreateSubfolder(parentFolder, name) {
  const folders = parentFolder.getFoldersByName(name);
  if (folders.hasNext()) {
    return folders.next();
  }
  return parentFolder.createFolder(name);
}

function sanitizeName(str) {
  return String(str || '').replace(/[\\/:*?"<>|]/g, '_').trim() || 'General';
}

function buildDriveFileName(teamId, teamName, originalName) {
  const safeId = sanitizeName(teamId || 'TEAM');
  const safeTeam = sanitizeName(teamName || 'Squad');
  const safeOrig = sanitizeName(originalName || 'presentation.pptx');
  return safeId + ' - ' + safeTeam + ' - ' + safeOrig;
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
