import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { peekRoomReturnProgress } from "../utils/roomNavigation";

const ScrollToTop = () => {
    const { pathname, state } = useLocation();
    const navigationType = useNavigationType();

    useEffect(() => {
        if (pathname === "/" && peekRoomReturnProgress(state, navigationType) !== null) {
            return;
        }
        window.scrollTo(0, 0);
    }, [pathname, state, navigationType]);

    return null;
};

export default ScrollToTop;
