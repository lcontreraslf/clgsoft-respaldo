# Arquitectura CLG Soft — Diagramas del Sistema

**Última actualización:** 11 de Marzo 2026

**Commits del día para referencia:**
- `fix(crm): enforce organizationId validation in MockCustomersRepository`
- `fix(crm): CustomersRepository implements interface explicitly — remove as unknown as cast`
- `fix(logging): remove as any cast in activityLogger — use unknown for metadata type`

---

## 1. Stack Tecnológico

```mermaid
graph LR
    subgraph Frontend["🖥️ Frontend"]
        NEXT["Next.js 16.1.4\nApp Router"]
        REACT["React 19"]
        TAILWIND["Tailwind CSS 4"]
        ECME["Ecme Template\n(UI Components)"]
        ZUSTAND["Zustand 5\n(UI State)"]
    end

    subgraph Backend["⚙️ Backend"]
        AUTHJS["Auth.js v5\n(Autenticación)"]
        DRIZZLE["Drizzle ORM\n(Queries)"]
        ZOD["Zod 4\n(Validación)"]
        PINO["Pino\n(Logging)"]
    end

    subgraph Infra["☁️ Infraestructura"]
        NEON["Neon\n(PostgreSQL)"]
        DOCKER["Docker +\nKamal"]
    end

    NEXT --> AUTHJS
    NEXT --> DRIZZLE
    DRIZZLE --> NEON
    ZOD --> DRIZZLE
```

---

## 2. Arquitectura de Capas

```mermaid
graph TD
    subgraph APP["src/app/ — Capa de Presentación"]
        PAGE["page.tsx\nServer Component\n(fetch + auth)"]
        LAYOUT["layout.tsx\nEnrutamiento y layouts"]
        API["api/\nRoute Handlers"]
    end

    subgraph MODULES["src/modules/ — Capa de Dominio"]
        subgraph CRM["crm/"]
            CRM_UI["ui/\nComponentes visuales"]
            CRM_SVC["services/\nLógica de negocio"]
            CRM_REPO["repositories/\nAcceso a datos"]
            CRM_CONTRACT["contracts/\nEsquemas Zod"]
            CRM_TYPES["types.ts\nTipos públicos"]
        end
        subgraph WORKSPACE["workspace/"]
            WS["services/ repositories/\ncontracts/ ui/"]
        end
        subgraph GOVERNANCE["governance/"]
            GOV["services/ repositories/\ncontracts/ ui/"]
        end
    end

    subgraph SERVER["src/server/ — Capa de Infraestructura"]
        AUTH["auth/\nAuth.js v5"]
        DB["db/\nDrizzle + Neon"]
        TENANCY["tenancy/\nMulti-tenant context"]
        LOGGING["logging/\nPino structured logs"]
        STORAGE["storage/\nFile management"]
    end

    PAGE -->|"await service.method(ctx)"| CRM_SVC
    CRM_SVC -->|"repository.query()"| CRM_REPO
    CRM_REPO -->|"db.query"| DB
    PAGE -->|"getCurrentOrganizationContext()"| TENANCY
    TENANCY -->|"getAuthSession()"| AUTH
    CRM_CONTRACT -->|"z.infer"| CRM_TYPES
```

---

## 3. Flujo de Datos — Request Completo

```mermaid
sequenceDiagram
    actor U as Usuario
    participant MW as middleware.ts
    participant PAGE as page.tsx (RSC)
    participant TENANCY as tenancy/index.ts
    participant AUTH as auth/index.ts
    participant SVC as CustomersService
    participant REPO as CustomersRepository
    participant DB as Neon PostgreSQL

    U->>MW: GET /crm/clients/list
    MW->>MW: Validar sesión + RBAC
    MW->>PAGE: Autorizado ✅

    PAGE->>TENANCY: getCurrentOrganizationContext()
    TENANCY->>AUTH: getAuthSession()
    AUTH-->>TENANCY: { user.id, activeTenantId }
    TENANCY->>DB: SELECT org WHERE userId = ?
    DB-->>TENANCY: { organization, role }
    TENANCY-->>PAGE: OrganizationContext

    PAGE->>SVC: getAll(ctx, params)
    SVC->>REPO: getAll({ organizationId, limit, offset })
    REPO->>DB: SELECT * FROM crm_clients WHERE org_id = ?
    DB-->>REPO: rows[]
    REPO->>REPO: toCustomerUI(row)
    REPO-->>SVC: { list: CustomerUI[], total }
    SVC-->>PAGE: { list, total }

    PAGE-->>U: HTML renderizado con datos
```

---

## 4. Modelo de Datos

```mermaid
erDiagram
    organizations {
        uuid id PK
        text name
        text slug UK
        enum status
        timestamp created_at
        timestamp updated_at
    }

    users {
        uuid id PK
        text email UK
        text name
        text avatar_url
        timestamp created_at
    }

    organization_memberships {
        uuid id PK
        uuid organization_id FK
        uuid user_id FK
        enum role
        timestamp created_at
    }

    organization_settings {
        uuid id PK
        uuid organization_id FK
        jsonb branding
        jsonb features
        jsonb limits
    }

    clients {
        uuid id PK
        uuid organization_id FK
        text name
        text email
        text rut
        text phone
        text notes
        timestamp created_at
        timestamp updated_at
        timestamp deleted_at
    }

    projects {
        uuid id PK
        uuid organization_id FK
        uuid client_id FK
        text name
        enum status
        date start_date
        date end_date
        timestamp deleted_at
    }

    tasks {
        uuid id PK
        uuid organization_id FK
        uuid project_id FK
        text title
        enum status
        enum priority
        date due_date
        timestamp deleted_at
    }

    audit_logs {
        uuid id PK
        uuid organization_id FK
        uuid actor_user_id FK
        text action
        text entity_type
        uuid entity_id
        jsonb metadata
        text ip
        timestamp created_at
    }

    events_outbox {
        uuid id PK
        uuid organization_id FK
        text event_type
        jsonb payload
        enum status
        timestamp created_at
    }

    organizations ||--o{ organization_memberships : "tiene"
    organizations ||--o{ organization_settings : "tiene"
    organizations ||--o{ clients : "tiene"
    organizations ||--o{ projects : "tiene"
    organizations ||--o{ tasks : "tiene"
    organizations ||--o{ audit_logs : "registra"
    organizations ||--o{ events_outbox : "emite"
    users ||--o{ organization_memberships : "pertenece"
    clients ||--o{ projects : "tiene"
    projects ||--o{ tasks : "tiene"
```

---

## 5. Patrón Repository Factory

```mermaid
graph TD
    PAGE["page.tsx"]
    SVC["CustomersService"]
    FACTORY["getCustomersRepository()\nfactory/index.ts"]
    INTERFACE["CustomersRepositoryInterface"]
    MOCK["MockCustomersRepository\n(USE_DB=false)"]
    REAL["CustomersRepository\n(USE_DB=true)"]
    MOCKDATA["mock/data/usersData"]
    NEON["Neon PostgreSQL"]

    PAGE --> SVC
    SVC --> FACTORY
    FACTORY --> INTERFACE
    INTERFACE --> MOCK
    INTERFACE --> REAL
    MOCK --> MOCKDATA
    REAL --> NEON

    style MOCK fill:#444,stroke:#888
    style REAL fill:#1a5c2a,stroke:#2d9e4a
    style NEON fill:#0a3d62,stroke:#1a7abf
```

---

## 6. Aislamiento Multi-tenant

```mermaid
graph LR
    subgraph ORG_A["Organización A"]
        A_CLIENTS["clients\norg_id = A"]
        A_PROJECTS["projects\norg_id = A"]
    end

    subgraph ORG_B["Organización B"]
        B_CLIENTS["clients\norg_id = B"]
        B_PROJECTS["projects\norg_id = B"]
    end

    QUERY["Repository.getAll()\n{ organizationId }"]

    QUERY -->|"WHERE org_id = A"| A_CLIENTS
    QUERY -->|"WHERE org_id = B"| B_CLIENTS

    GUARD["tenant-audit.ts\nprebuild guard"]
    GUARD -->|"bloquea deploy si falta organizationId"| QUERY
```

---

_Diagramas generados con Mermaid. Se visualizan en GitHub, Notion, y cualquier editor compatible._
_Para actualizar: editar este archivo y el correspondiente `architecture-diagram.mmd`_
