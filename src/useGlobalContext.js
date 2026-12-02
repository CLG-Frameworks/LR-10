import {useContext} from "react";
import {AppContext} from "./context.jsx";

export const useGlobalContext = () => {
    return useContext(AppContext);
};
