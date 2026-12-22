import { MetaDataInsert } from "@/platform/index.js";
import PageHeader from "./PageHeader.jsx";

/**
 * Shared frame for resource pages: private metadata, width wrapper and
 * an optional header.
 *
 * @param {{icon, theme, label, description}} [header]
 */
const ResourcePage = ({ title, description, header, children, ...props }) => (
  <>
    <MetaDataInsert title={title} description={description} noIndex {...props}  />
    <div className="max-w-full">
      {header && <PageHeader {...header} />}
      {children}
    </div>
  </>
);

export default ResourcePage;
