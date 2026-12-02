The `package.json` file for the React + Vite application i am working used to look like this before i begun updating it:

```json
{
	"name": "client",
	"private": true,
	"version": "0.0.0",
	"type": "module",
	"scripts": {
		"dev": "vite",
		"sitemap": "node generate-sitemap.js",
		"build": "npm run sitemap && vite build",
		"lint": "eslint .",
		"preview": "vite preview",
		"traceWarnings": "echo 'No trace warning setup yet.'"
	},
	"dependencies": {
		"@tanstack/react-query": "^5.101.0",
		"axios": "^1.18.0",
		"framer-motion": "^12.40.0",
		"lucide-react": "^1.14.0",
		"react": "^19.2.6",
		"react-dom": "^19.2.6",
		"react-helmet-async": "^3.0.0",
		"react-router-dom": "^7.15.0",
		"react-toastify": "^11.1.0"
	},
	"devDependencies": {
		"@eslint/js": "^10.0.1",
		"@types/react": "^19.2.14",
		"@types/react-dom": "^19.2.3",
		"@vitejs/plugin-react": "^6.0.1",
		"autoprefixer": "^10.5.0",
		"eslint": "^10.3.0",
		"eslint-plugin-react-hooks": "^7.1.1",
		"eslint-plugin-react-refresh": "^0.5.2",
		"globals": "^17.6.0",
		"postcss": "^8.5.14",
		"tailwindcss": "^3.4.19",
		"vite": "^8.0.12",
		"vite-plugin-sitemap": "^0.8.2"
	}
}
```

now it looks like so:

```text
\client\package.json
```

```json
{
	"name": "client",
	"private": true,
	"version": "0.0.0",
	"type": "module",
	"scripts": {
		"dev": "vite",
		"sitemap": "node generate-sitemap.js",
		"build": "npm run sitemap && vite build",
		"lint": "eslint .",
		"preview": "vite preview",
		"traceWarnings": "echo 'No trace warning setup yet.'"
	},
	"dependencies": {
		"@tailwindcss/vite": "^4.3.5",
		"@tanstack/react-query": "^5.108.4",
		"axios": "^1.21.1",
		"framer-motion": "^14.14.0",
		"lucide-react": "^1.85.0",
		"react": "^19.3.1",
		"react-dom": "^19.3.1",
		"react-helmet-async": "^3.2.0",
		"react-router-dom": "^7.18.7",
		"react-toastify": "^11.2.0",
		"tailwindcss": "^4.3.5"
	},
	"devDependencies": {
		"@eslint/js": "^10.0.1",
		"@types/react": "^19.3.0",
		"@types/react-dom": "^19.3.0",
		"@vitejs/devtools": "^0.8.3",
		"@vitejs/devtools-rolldown": "^0.8.3",
		"@vitejs/devtools-vite": "^0.8.3",
		"@vitejs/plugin-react": "^6.3.0",
		"eslint": "^10.15.0",
		"eslint-plugin-react-hooks": "^7.1.1",
		"eslint-plugin-react-refresh": "^0.5.8",
		"globals": "^17.14.0",
		"vite": "^8.4.0",
		"vite-plugin-sitemap": "^0.11.0"
	}
}
```

The global CSS file used to look like so:

```css
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap");

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
	body {
		@apply bg-[#030712] text-white antialiased;
	}

	::-webkit-scrollbar {
		@apply w-1.5;
	}

	::-webkit-scrollbar-track {
		@apply bg-[#0A0F1F];
	}

	::-webkit-scrollbar-thumb {
		@apply bg-white/10 rounded-full hover:bg-white/20 transition-colors;
	}
}

@layer utilities {
	.glass {
		@apply bg-white/5 backdrop-blur-xl border border-white/5;
	}

	.glow {
		@apply shadow-[0_0_30px_rgba(59,130,246,0.1)];
	}

	.text-gradient {
		@apply bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent;
	}
}

/* Loading spinner */
.spinner {
	border: 2px solid rgba(255, 255, 255, 0.1);
	border-top-color: #3b82f6;
	border-radius: 50%;
	width: 24px;
	height: 24px;
	animation: spin 0.8s linear infinite;
}

@keyframes spin {
	to {
		transform: rotate(360deg);
	}
}
```

now as i am updating the application and preparing it to receive Shadcn `~\client\src\index.css`, looks like so:

```css
@import "tailwindcss";
```

As you might have already noticed, i am transitioning the application to adopt the use of Tailwindcss v4 and in the process of initializing Shadcn.

With that said, i need your assistance to come up with a preset that can be generated from [New Project](https://ui.shadcn.com/create). I need for that preset to cover the same or similar styles that the application was previously using
