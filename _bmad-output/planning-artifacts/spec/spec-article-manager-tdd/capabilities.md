# Capabilities: Academic TDD Article Manager

| ID | Capability | Intent | Success Signal |
| :--- | :--- | :--- | :--- |
| **CAP-1** | Article Management | Admin can create, update, and delete articles including their stock quantity. | Admin can successfully save and modify article details; changes reflect in the management dashboard. |
| **CAP-2** | Status Lifecycle | Admin can toggle articles between `Draft` and `Published`. | Published articles are discoverable by Visitors; Drafts are strictly hidden from public view. |
| **CAP-3** | Taxonomy Mapping | Assign and manage categories and tags for articles (Many-to-Many). | Articles are correctly linked to multiple categories/tags; filters return correct subsets of articles. |
| **CAP-4** | Article Discovery | Visitors/Admin can search articles via full-text search on title and content. | Search results return all articles containing the keyword in the title or body. |
| **CAP-5** | Dynamic Stock View | Frontend displays real-time quantity and "Out of Stock" status without manual refresh. | Stock number updates automatically via polling; "Out of Stock" label appears instantly when quantity reaches 0. |
| **CAP-6** | Direct Purchase | Authenticated users can purchase an article if stock is available. | System verifies `quantity > 0`, decrements stock, and creates a record in the `orders` table. |
| **CAP-7** | Order History | Admin can view all completed purchases including visitor details. | Admin dashboard displays a list of all orders with associated article and user information. |
| **CAP-8** | Account Management | Users can create accounts with valid email formats and secure passwords. | Valid credentials grant access to the system; invalid formats are rejected with an error message. |
| **CAP-9** | Access Control | Middleware protects administrative routes and purchase actions. | Unauthorized users are redirected to login; Visitors cannot access `/admin` endpoints. |
| **CAP-10** | Input Validation | System rejects malformed or hostile input across all forms. | All inputs are validated (e.g., no negative quantities, valid email regex) before processing. |
