import { useEffect } from "react";
import { useLocation } from "react-router";


export const useScrollToTopOnNav = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, [pathname])
}
