import { Outlet } from "react-router-dom";
import GatewayHeader from "./GatewayHeader.jsx";
import GatewayFooter from "./GatewayFooter.jsx";

/**
 * Public-facing shell: header + page content + footer.
 * Pages render their own <Container>, so <main> adds no padding.
 * Used by the landing page and (for now) the login/register routes.
 */
export default function MarketingLayout() {
	return (
		<div className="flex min-h-screen flex-col">
			<GatewayHeader />
			<main id="main-content" className="flex-1">
				<Outlet />
			</main>
			<GatewayFooter />
		</div>
	);
}
