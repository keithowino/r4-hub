import { cn } from "@/lib/utils";

// logoIcon={{
// 						width: "22px",
// 						height: "22px",
// 						fontSize: "9px",
// 					}}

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
