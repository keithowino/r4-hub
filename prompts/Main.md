Here as well:

```text
~\client\src\modules\gateway\layouts\GatewayFooter.jsx
```

```jsx
import React from "react";
import Logo from "@/components/custom/Logo.jsx";
import { platformData, useCommon } from "@/platform/index.js";

const GatewayFooter = () => {
	const { styles } = useCommon();
	const { metadata } = platformData;

	return (
		<footer className="relative z-10 border-t border-[#1e2330] py-6 px-4 sm:px-6 md:px-10 w-full">
			{/* Desktop Layout */}
			<div className="hidden sm:flex items-center justify-between gap-3">
				<Logo
					logoClassName="w-6 h-6 text-[9px]"
					wrapperClassName="gap-1"
					brandTitleWrapperClassName="text-sm"
				/>
				<p className="text-xs text-[#3a4260]">
					© {new Date().getFullYear()} {metadata.name}. All rights
					reserved.
				</p>
				<p className="text-xs text-[#3a4260]">
					Powered by{" "}
					<a
						href={metadata.parentCompany.liveLink}
						style={styles.footerLink}
						target="_blank"
						rel="noopener noreferrer"
						className="hover:text-[#6c63ff] transition-colors"
					>
						{metadata.parentCompany.name}
					</a>
				</p>
			</div>

			{/* Mobile Layout - Centered Stack */}
			<div className="flex sm:hidden flex-col items-center gap-3">
				<Logo
					gap="1"
					fontsize="sm"
					logoIcon={{
						width: "22px",
						height: "22px",
						fontSize: "9px",
					}}
				/>
				<p className="text-xs text-[#3a4260] text-center">
					© {new Date().getFullYear()} {metadata.name}.
					<br />
					All rights reserved.
				</p>
				<p className="text-xs text-[#3a4260]">
					Powered by{" "}
					<a
						href={metadata.parentCompany.liveLink}
						style={styles.footerLink}
						target="_blank"
						rel="noopener noreferrer"
						className="hover:text-[#6c63ff] transition-colors"
					>
						{metadata.parentCompany.name}
					</a>
				</p>
			</div>
		</footer>
	);
};

export default GatewayFooter;
```

In this <GatewayFooter /> component let's as well drop the use of the Common provider and revert to use Tailwindcss class styling.

In it, we have this component:

```text
~\client\src\components\custom\Logo.jsx
```

```jsx
import { cn } from "@/lib/utils";

const Logo = ({
	wrapperClassName,
	logoClassName,
	brandTitleWrapperClassName = "text-lg",
}) => {
	return (
		<div className={cn("flex items-center", wrapperClassName)}>
			<div
				className={cn(
					"bg-linear-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-white",
					logoClassName,
				)}
			>
				R4
			</div>
			<span
				className={cn(
					"font-bold text-foreground",
					brandTitleWrapperClassName,
				)}
			>
				R4{" "}
				<span className="bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
					Hub
				</span>
			</span>
		</div>
	);
};

export default Logo;
```

Work on it's overall responsiveness also the padding of this part needs attention:

```jsx
<div
	className={cn(
		"bg-linear-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-white",
		logoClassName,
	)}
>
	R4
</div>
```

When the screen width starts to decrease it's padding hasn't been configured.