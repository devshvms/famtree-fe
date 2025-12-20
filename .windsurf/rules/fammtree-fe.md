---
trigger: always_on
---
# Core Frontend Principles

### 1. Modularity
- Every feature must be:
  - Independently developable
  - Independently testable
  - Independently replaceable
- Use **feature-based folder structure**, not page-based.
- Avoid tight coupling between components.

**Rule**
> If a component cannot be deleted without breaking unrelated features, it is too tightly coupled.

---

### 2. Extensibility
- Design for **future unknown requirements**.
- Prefer composition over inheritance.
- Avoid hard-coded assumptions:
  - Roles
  - Permissions
  - Themes
  - Layouts
- All major behavior must be configurable.

**Examples**
- Feature flags for gated pages
- Role-based UI rendering via configuration
- Theme tokens instead of fixed colors

---

### 3. Upgradeability
- Breaking changes must be isolated.
- Public interfaces should remain stable.
- Internal implementation can change freely.

**Rules**
- Never import deep internal paths across features
- Expose only:
  - Public components
  - Public hooks
  - Public services

---

# Website Themes

## Themes
- **Futuristic (Matrix-inspired)**
- **Clean (Lite solid color combinations)**

---

# Website Page Structure & Imagination Views

## Login Page
- First-time login (as **Tenant_Admin** and **User**)
- Login options:
  - Tenant_Admin
  - User

## Register Page
- New User Registration

---

## Dashboard Page

### [TENANT_ADMIN] Dashboard
- **Tenant Profile**
  - Tenant contact info (email, tenant details)
  - Password change
- **Create Family Tree**
  - Interactive form page
- **Preview / View Family Tree** (Main / Default Page)
  - Interactive 3D graph view
  - Nodes (spheres) represent persons
  - Edges (lines) represent relationships (parent → child)
  - Spouses connected to each other (considered as nodes/spheres)
  - On selecting a node:
    - Detailed view of the specific person (side panel?)
    - Edit specific person (side panel? add new relationships or update details)
    - Expand associations and relationships:
      - Displays new nodes (spouses / parents / children) around the selected node
- **User Management Page**
  - Manage users
  - Access controls
- **Audit Logs Page**
  - Review / view audit logs
  - Various filters
- **Usage & Limit Management Page**
  - Subscription management
  - Hidden behind a feature flag

---

### [STANDARD_USER] Dashboard
- **User Profile**
  - User contact info (email, user details)
  - Tenant email and tenant name the user belongs to
  - User contributions list
  - Password change
- **Create Family Tree**
  - Interactive form page
- **Preview / View Family Tree** (Main / Default Page)
  - Interactive 3D graph view
  - Nodes (spheres) represent persons
  - Edges (lines) represent relationships (parent → child)
  - Spouses connected with each other (considered as spheres)
  - On selecting a node:
    - Detailed view of the specific person (side panel?)
    - Edit specific person (side panel? add new relationships or update details)
    - Expand associations and relationships:
      - Displays new nodes (spouses / parents / children) around the selected node
- **Family Tree Management Page**
  - Manage family trees

---

## Informational Pages
- About & Contact Page
- Documentation Page
- Pricing Page (hidden behind a feature flag)
- FAQ Page
- Terms and Conditions Page
- Privacy Policy Page

---

## Logout


