const metadata = {
	name: "R4 Hub",
	slug: "Your Dev Resource Hub",
	description:
		"All your developer resources. Organized. Accessible. Powered by AI.",
	keywords: "",
	liveLink: "https://r4-hub.vercel.app/",
	image: "https://raw.githubusercontent.com/keithowino/r4-hub/refs/heads/main/client/public/screenshot-desktop.jpeg",
	author: "Pickaxe & Shovel team",
	parentCompany: {
		name: "Pickaxe & Shovel",
		liveLink: "https://pickaxe-and-shovel.vercel.app/",
	},
};

// Social media sharing metadata
const social = {
	twitterHandle: "@r4hub",
	facebook: "r4hub",
	instagram: "r4.hub",
};

const stack = [
	"MongoDB",
	"Express",
	"React",
	"Node.js",
	"Vercel",
	"Cloudinary",
];

const THEME_OPTIONS = [
    {
        value: "system",
        label: "System",
        description: "Follow your device's appearance preference.",
    },
    {
        value: "light",
        label: "Light",
        description: "Always use the light appearance.",
    },
    {
        value: "dark",
        label: "Dark",
        description: "Always use the dark appearance.",
    },
];

export default {
    metadata,
    social,
    stack,
    THEME_OPTIONS,
};
