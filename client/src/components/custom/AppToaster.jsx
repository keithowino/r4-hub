import { ToastContainer } from "react-toastify";
import { useTheme } from "@/platform/index.js";

/** Colors come from the app's tokens, so the toast follows light/dark automatically */
const TOAST_STYLE = {
  background: "var(--card)",
  color: "var(--card-foreground)",
  border: "1px solid var(--border)",
  fontSize: "13px",
  borderRadius: "10px",
};

const AppToaster = () => {
  const { resolvedTheme } = useTheme();

  return (
    <ToastContainer
      position="bottom-right"
      autoClose={4000}
      hideProgressBar
      newestOnTop
      closeOnClick
      pauseOnHover
      theme={resolvedTheme}
      toastStyle={TOAST_STYLE}
    />
  );
};

export default AppToaster;
