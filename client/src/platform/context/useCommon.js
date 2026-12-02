import { useContext } from "react";
import CommonContext from "./CommonContext.jsx";

export const useCommon = () => {
	const ctx = useContext(CommonContext);
	if (!ctx) {
		throw new Error("useCommon must be used within an CommonProvider");
	}
	return ctx;
};
