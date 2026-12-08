export const crmRocketCaseStudy = {
  title: "CRM Rocket Platform",
  summary:
    "Building maintainable front-end workflows for CRM, loyalty operations, rewards and reporting.",
  context: [
    { label: "My role", value: "R&D / Front-end Developer" },
    { label: "Domain", value: "CRM & loyalty operations" },
    { label: "Focus", value: "Architecture, reusable UI & API integration" }
  ],
  problem:
    "Loyalty operations involve connected workflows: configuring rewards, managing margin settings, reviewing transactions and using analytics dashboards. The platform needed to support these back-office tasks alongside customer-facing point redemption, discounts and rewards.",
  responsibilities: [
    "Designed and maintained the React / Next.js front-end architecture for CRM, loyalty and reward management modules.",
    "Built reusable TypeScript components, form validation patterns and shared state logic across back-office screens.",
    "Integrated REST APIs, authentication flows, error handling and data mapping for production workflows.",
    "Worked with PMs, SAs, QA and backend teams from requirement analysis through release and production support."
  ],
  workflows: [
    {
      title: "Reward configuration",
      challenge: "Configuration screens combine reusable form inputs with reward-specific business requirements.",
      implementation: "Built reusable TypeScript UI components and form validation patterns, then integrated configuration screens with REST APIs and error handling.",
      outcome: "Shared form patterns support consistent validation and reduce repeated implementation across related settings screens.",
      steps: ["Reward settings", "Form validation", "REST API integration"]
    },
    {
      title: "Transaction reports & analytics",
      challenge: "Data-heavy operational screens need API responses translated into information that teams can review and use.",
      implementation: "Developed transaction reports and analytics dashboards, mapped API data to UI needs, and optimized component rendering and data flow.",
      outcome: "Maintainable data mapping and rendering support ongoing reporting changes and production troubleshooting.",
      steps: ["API responses", "Data mapping", "Reports & dashboards"]
    }
  ],
  approach: [
    {
      title: "Components & architecture",
      description:
        "Built business workflows with reusable TypeScript UI components and shared interface patterns.",
      points: [
        "Reusable components keep related screens consistent and reduce duplicated implementation.",
        "Module-specific UI handles the requirements of reward settings, reports and operational workflows."
      ]
    },
    {
      title: "State & data flow",
      description:
        "Used shared state logic and optimized component rendering and API data flow for data-heavy screens.",
      points: [
        "Shared state supports information needed across connected screens.",
        "Clear data flow helps keep business rules and UI updates maintainable."
      ]
    },
    {
      title: "Forms & validation",
      description:
        "Created reusable form validation patterns for configuration and back-office workflows.",
      points: [
        "Consistent validation rules help users identify missing or invalid input.",
        "Shared form patterns keep related features aligned as requirements evolve."
      ]
    },
    {
      title: "API integration",
      description:
        "Connected operational screens to REST APIs and external services, including authentication and error handling.",
      points: [
        "Data mapping connects API responses with the information each workflow needs.",
        "Error handling supports troubleshooting and production issue resolution."
      ]
    }
  ],
  impact: [
    {
      title: "Less repeated implementation",
      description:
        "Reusable components, validation patterns and shared state logic reduce duplication across related features."
    },
    {
      title: "More consistent workflows",
      description:
        "Shared UI and form patterns give operations teams a consistent way to work across configuration, rewards and reports."
    },
    {
      title: "Maintainable production features",
      description:
        "Component architecture, API data mapping and error handling support ongoing feature changes and production troubleshooting."
    }
  ]
};
