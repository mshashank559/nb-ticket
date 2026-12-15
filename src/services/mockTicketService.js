// NetBounce Ticketing Service - Enterprise Functional Mock Layer
// API-Ready for future Node.js + Express + MongoDB + AWS backend

export const roles = [
  {
    id: "process_analyst",
    name: "Process Analyst",
    team: "Quality & Operations",
    defaultUser: "Amit Verma",
    description: "Central authority: review, assign tickets, start 24h SLA, manage breaches, grant relaxations, and manage users."
  },
  {
    id: "marketing_tl",
    name: "Marketing TL",
    team: "Marketing & Lead Gen",
    defaultUser: "Shilp Mehta",
    description: "Create marketing tickets using structured 10 topics/subtopics, resolve assigned tickets, track SLA countdown."
  },
  {
    id: "sales_tl",
    name: "Sales TL",
    team: "Sales & Placement",
    defaultUser: "Rohan Sen",
    description: "Create custom issue sales tickets, resolve assigned tickets, track SLA countdown."
  },
  {
    id: "lead_tl",
    name: "Lead TL",
    team: "Lead Team",
    defaultUser: "Pooja Hegde",
    description: "Create lead inquiries, coordinate placement complaints with Marketing & Sales, track 24h SLA."
  },
  {
    id: "manager",
    name: "Manager",
    team: "Executive Leadership",
    defaultUser: "Kavita Rao",
    description: "Governance oversight: review escalated breach tickets, monitor cross-team SLA compliance."
  },
];

// Exact 10 Marketing Topics & Subtopics provided by the business
export const marketingTopics = {
  "No Calls / No Interviews": [
    "Candidate is not receiving calls or interviews.",
    "Candidate is concerned about the lack of interview activity.",
    "Candidate has concerns regarding overall marketing progress.",
  ],
  "Interview / Proxy Issues": [
    "Proxy did not perform well during the interview.",
    "Proxy provided incorrect information.",
    "Candidate reports that the proxy negatively impacted the interview.",
    "Candidate has concerns regarding the proxy used.",
  ],
  "Recruiter Complaints": [
    "Candidate has a complaint regarding the recruiter.",
    "Candidate is not satisfied with the recruiter's communication or support.",
    "Candidate requests a recruiter change.",
  ],
  "Senior Recruiter / Team Lead Request": [
    "Candidate specifically requests to speak with a Senior Recruiter.",
    "Candidate specifically requests to speak with a Team Lead.",
    "The current recruiter is unable to resolve the candidate's issue.",
  ],
  "Email ID Issues": [
    "Candidate cannot access the email ID.",
    "Email is locked or blocked.",
    "Login/password-related issues.",
    "Candidate is not receiving emails.",
    "Any other issue related to the candidate's marketing email ID.",
  ],
  "BGC Issues": [
    "Candidate has an issue with the BGC process.",
    "BGC is delayed.",
    "Candidate has questions regarding BGC documents or verification.",
    "Candidate reports an issue with the BGC vendor/process.",
  ],
  "RUC Issues": [
    "Candidate has an issue related to RUC.",
    "Candidate has questions or concerns regarding RUC status/process.",
    "Candidate reports a problem with RUC-related activity.",
  ],
  "Resume / Profile Issues": [
    "Resume requires an update or correction.",
    "Candidate identifies incorrect profile information.",
    "Candidate wants to add or remove important experience, skills, or certifications.",
  ],
  "LinkedIn / Job Portal Issues": [
    "Candidate is facing an issue with LinkedIn or another job portal being used for marketing.",
    "Profile is restricted, blocked, or inaccessible.",
    "Candidate has concerns regarding job applications or profile activity.",
  ],
  "Wrong / Duplicate Applications": [
    "Candidate reports duplicate applications.",
    "Candidate receives an application for a position that does not match their profile.",
    "Candidate has concerns regarding incorrect application information.",
  ],
};

// Backwards compatibility alias for categories
export const categories = marketingTopics;

// Prohibited ticket creation reasons for Marketing TL
export const prohibitedMarketingTickets = [
  "Checking the internal marketing process.",
  "Direct communication with Recruiters or Senior Recruiters – strictly prohibited.",
  "Requesting calls for slot payments.",
  "Routine process/status updates.",
  "Following up on individual recruiter performance.",
  "Requesting special treatment for a particular candidate.",
];

// Initial Users for User Management (Process Analyst can manage and add new TLs)
export const initialUsers = [
  {
    id: "USR-101",
    name: "Rudra Patel",
    email: "rudra.p@netbounceplacement.com",
    password: "MM@123",
    role: "manager",
    roleName: "Manager",
    department: "Executive Leadership",
    team: "Management",
    manager: "",
    managerId: "",
    managerEmail: "",
    status: "Active",
    ticketsCount: 0,
    createdAt: "05 Jan 2026",
  },
  {
    id: "USR-106",
    name: "Shilp Patel",
    email: "shilp@netbounceplacement.com",
    password: "admin@123",
    role: "manager",
    roleName: "Manager",
    department: "Executive Leadership",
    team: "Management",
    manager: "",
    managerId: "",
    managerEmail: "",
    status: "Active",
    ticketsCount: 0,
    createdAt: "05 Jan 2026",
  },
  {
    id: "USR-102",
    name: "Shashank Mishra",
    email: "mshashank559@gmail.com",
    password: "PA@123",
    role: "process_analyst",
    roleName: "Process Analyst & Admin",
    department: "Quality & Operations",
    team: "Central Governance",
    manager: "",
    managerId: "",
    managerEmail: "",
    status: "Active",
    ticketsCount: 0,
    createdAt: "28 Sept 2026",
  },
  {
    id: "USR-107",
    name: "Aditi Mohapatra",
    email: "aditi.m@netbounceplacement.com",
    password: "PA@123",
    role: "process_analyst",
    roleName: "Process Analyst",
    department: "Quality & Operations",
    team: "SLA Governance",
    manager: "",
    managerId: "",
    managerEmail: "",
    status: "Active",
    ticketsCount: 0,
    createdAt: "10 Jan 2026",
  },
  {
    id: "USR-108",
    name: "Sneha Agrawal",
    email: "Sneha.a@netbounceplacement.com",
    password: "PA@123",
    role: "process_analyst",
    roleName: "Process Analyst",
    department: "Quality & Operations",
    team: "Operations Quality",
    manager: "",
    managerId: "",
    managerEmail: "",
    status: "Active",
    ticketsCount: 0,
    createdAt: "15 Jan 2026",
  },
  {
    id: "USR-103",
    name: "Mukesh Chaudhary",
    email: "mukesh@netbounceplacement.com",
    password: "TL@123",
    role: "marketing_tl",
    roleName: "Marketing TL",
    department: "Marketing & Lead Gen",
    team: "Marketing Team Alpha",
    manager: "Rudra Patel",
    managerId: "USR-101",
    managerEmail: "rudra.p@netbounceplacement.com",
    status: "Active",
    ticketsCount: 0,
    createdAt: "01 Feb 2026",
  },
  {
    id: "USR-105",
    name: "Shivam Barot",
    email: "shivam.b@netbounceplacement.com",
    password: "TL@123",
    role: "marketing_tl",
    roleName: "Marketing TL",
    department: "Marketing & Lead Gen",
    team: "Marketing Team North",
    manager: "Shilp Patel",
    managerId: "USR-106",
    managerEmail: "shilp@netbounceplacement.com",
    status: "Active",
    ticketsCount: 0,
    createdAt: "12 Jan 2026",
  },
  {
    id: "USR-109",
    name: "Preet A",
    email: "preet.a@netbounceplacement.com",
    password: "preet@12",
    role: "sales_tl",
    roleName: "Sales TL",
    department: "Sales & Placement",
    team: "Sales Team Beta",
    manager: "",
    managerId: "",
    managerEmail: "",
    status: "Active",
    ticketsCount: 0,
    createdAt: "14 Jan 2026",
  },
  {
    id: "USR-104",
    name: "Nilesh Gurjar",
    email: "nilesh.g@netbounceplacement.com",
    password: "Sales@123",
    role: "sales_tl",
    roleName: "Sales TL",
    department: "Sales & Placement",
    team: "Sales Team South",
    manager: "",
    managerId: "",
    managerEmail: "",
    status: "Active",
    ticketsCount: 0,
    createdAt: "15 Jan 2026",
  },
  {
    id: "USR-110",
    name: "Ved Prakash Gupta",
    email: "vedprakash.g@netbounceplacement.com",
    password: "Sales@123",
    role: "sales_tl",
    roleName: "Sales TL",
    department: "Sales & Placement",
    team: "Sales Team Gamma",
    manager: "",
    managerId: "",
    managerEmail: "",
    status: "Active",
    ticketsCount: 0,
    createdAt: "20 Jan 2026",
  },
];

// Clean tickets store (no fake / mock tickets)
export const initialTickets = [];

// In-memory / LocalStorage State Store
const TICKETS_KEY = 'netbounce_tickets_v4_live';
const USERS_KEY = 'netbounce_users_v4_live';
const NOTIFS_KEY = 'netbounce_notifs_v4_live';
try {
  localStorage.removeItem('netbounce_tickets_v3_clean');
  localStorage.removeItem('netbounce_tickets_v3');
  localStorage.removeItem('netbounce_tickets_v2');
  localStorage.removeItem('netbounce_notifs_v3');
  localStorage.removeItem('netbounce_notifs_v2');
  localStorage.removeItem('netbounce_users_v3_live');
  localStorage.removeItem('netbounce_users_v2');
  localStorage.removeItem('netbounce_users_v1');
} catch (e) {}

export const getStoredTickets = (userIdentifier = null) => {
  try {
    let email = null;
    if (typeof userIdentifier === 'object' && userIdentifier !== null) {
      email = userIdentifier.email;
    } else if (typeof userIdentifier === 'string' && userIdentifier.includes('@')) {
      email = userIdentifier;
    } else if (typeof userIdentifier === 'string' && userIdentifier.trim()) {
      try {
        const users = getStoredUsers();
        const found = users.find((u) =>
          (u.name && u.name.trim().toLowerCase() === userIdentifier.trim().toLowerCase()) ||
          (u.id && u.id.trim().toLowerCase() === userIdentifier.trim().toLowerCase())
        );
        if (found?.email) email = found.email;
      } catch (e) {}
    }

    if (!email) {
      try {
        const u = JSON.parse(sessionStorage.getItem('authUser') || '{}');
        email = u.email;
      } catch (e) {}
    }

    if (email) {
      const userKey = `netbounce_tickets_${email.toLowerCase().trim()}`;
      const userData = localStorage.getItem(userKey);
      if (userData) {
        const parsed = JSON.parse(userData);
        if (Array.isArray(parsed)) return parsed;
      }
    }

    const data = localStorage.getItem(TICKETS_KEY);
    if (data) return JSON.parse(data);
  } catch (e) {
    // fallback to memory
  }
  return initialTickets;
};

export const saveStoredTickets = (ticketsList, userIdentifier = null) => {
  try {
    let email = null;
    if (typeof userIdentifier === 'object' && userIdentifier !== null) {
      email = userIdentifier.email;
    } else if (typeof userIdentifier === 'string' && userIdentifier.includes('@')) {
      email = userIdentifier;
    } else if (typeof userIdentifier === 'string' && userIdentifier.trim()) {
      try {
        const users = getStoredUsers();
        const found = users.find((u) =>
          (u.name && u.name.trim().toLowerCase() === userIdentifier.trim().toLowerCase()) ||
          (u.id && u.id.trim().toLowerCase() === userIdentifier.trim().toLowerCase())
        );
        if (found?.email) email = found.email;
      } catch (e) {}
    }

    if (!email) {
      try {
        const u = JSON.parse(sessionStorage.getItem('authUser') || '{}');
        email = u.email;
      } catch (e) {}
    }

    if (email && Array.isArray(ticketsList)) {
      const userKey = `netbounce_tickets_${email.toLowerCase().trim()}`;
      localStorage.setItem(userKey, JSON.stringify(ticketsList));
    }
    localStorage.setItem(TICKETS_KEY, JSON.stringify(ticketsList));
  } catch (e) {}
};

export const getStoredUsers = () => {
  try {
    const data = localStorage.getItem(USERS_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      // Clean up: ONLY Marketing TLs can have a reporting manager. Sales TL, Process Analyst, Manager have no manager.
      return parsed.map((u) => {
        if (u.role !== 'marketing_tl') {
          return { ...u, manager: '', managerId: '', managerEmail: '' };
        }
        return u;
      });
    }
  } catch (e) {}
  return initialUsers;
};

export const saveStoredUsers = (usersList) => {
  try {
    const cleaned = usersList.map((u) => {
      if (u.role !== 'marketing_tl') {
        return { ...u, manager: '', managerId: '', managerEmail: '' };
      }
      return u;
    });
    localStorage.setItem(USERS_KEY, JSON.stringify(cleaned));
  } catch (e) {}
};

export const initialNotifications = [];

export const getStoredNotifications = () => {
  try {
    const data = localStorage.getItem(NOTIFS_KEY);
    if (data) return JSON.parse(data);
  } catch (e) {}
  return initialNotifications;
};

export const saveStoredNotifications = (notifs) => {
  try {
    localStorage.setItem(NOTIFS_KEY, JSON.stringify(notifs));
  } catch (e) {}
};

// Activity log aggregation
export const activity = [];

export const getDynamicLast7Days = () => {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
  });
};

export const analytics = {
  trend: [0, 0, 0, 0, 0, 0, 0],
  labels: getDynamicLast7Days(),
  teams: [
    {
      name: "Marketing",
      value: 0,
      color: "#2563eb",
    },
    {
      name: "Sales",
      value: 0,
      color: "#0ea5a4",
    },
    {
      name: "Quality Ops",
      value: 0,
      color: "#f59e0b",
    },
  ],
};

// Main Exported Ticket array for direct references
export const tickets = initialTickets;

// API Base URL (empty for local proxy, or set via VITE_API_URL in production Vercel)
export const API_BASE = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_URL)
  ? import.meta.env.VITE_API_URL.replace(/\/$/, '')
  : '';

export const apiUrl = (endpoint) => `${API_BASE}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;

// API Service Interface (Future Backend Ready)
const syncToBackend = async (method, path = '', body = null) => {
  try {
    const res = await fetch(apiUrl(`/api/tickets${path}`), {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (res.ok) return await res.json();
    const errText = await res.text();
    console.error(`[syncToBackend] Error ${res.status}:`, errText);
  } catch (e) {
    console.error('[syncToBackend] Network error:', e);
  }
  return null;
};

// API Service Interface (Connected to MongoDB Backend with Local Fallback)
export const ticketApi = {
  list: async (overrideUser = null) => {
    try {
      const authUserStr = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('authUser') : null;
      let authUser = authUserStr ? JSON.parse(authUserStr) : null;
      if (overrideUser) authUser = { ...authUser, ...overrideUser };

      const demoRole = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('demoRole') : null;
      const demoUser = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('demoUser') : null;

      const effectiveRole = overrideUser?.role || demoRole || authUser?.role || '';
      const effectiveName = overrideUser?.name || demoUser || authUser?.name || '';
      const effectiveEmail = overrideUser?.email || authUser?.email || '';

      const headers = {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
      };
      if (effectiveRole) headers['x-user-role'] = effectiveRole;
      if (effectiveName) headers['x-user-name'] = effectiveName;
      if (effectiveEmail) headers['x-user-email'] = effectiveEmail;

      const res = await fetch(apiUrl(`/api/tickets?_t=${Date.now()}`), {
        headers,
        cache: 'no-store',
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          saveStoredTickets(data, effectiveEmail);
          return data;
        }
      }
    } catch (e) {}
    return getStoredTickets(overrideUser?.email);
  },

  getInterDepartmentalStats: async () => {
    try {
      const res = await fetch(apiUrl('/api/tickets/inter-departmental-stats'));
      if (res.ok) return await res.json();
    } catch (e) {}
    return null;
  },

  get: async (id) => {
    try {
      const authUserStr = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('authUser') : null;
      const authUser = authUserStr ? JSON.parse(authUserStr) : null;
      const demoRole = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('demoRole') : null;
      const demoUser = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('demoUser') : null;
      const headers = {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
      };
      if (demoRole) headers['x-user-role'] = demoRole;
      if (demoUser) headers['x-user-name'] = demoUser;
      if (authUser?.email) headers['x-user-email'] = authUser.email;

      const res = await fetch(apiUrl(`/api/tickets/${id}?_t=${Date.now()}`), {
        headers,
        cache: 'no-store',
      });
      if (res.ok) {
        const fresh = await res.json();
        if (fresh && fresh.id) {
          const list = getStoredTickets();
          const updated = list.map((t) => (t.id === fresh.id ? { ...t, ...fresh } : t));
          saveStoredTickets(updated);
        }
        return fresh;
      }
    } catch (e) {}
    return getStoredTickets().find((t) => t.id === id);
  },
  
  create: async (payload) => {
    const list = getStoredTickets();
    const newId = `TKT-${1001 + list.length}`;
    const now = new Date();
    const timeStr = `Today · ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    
    const targetAssignee = payload.assignee && payload.assignee !== 'Unassigned' ? payload.assignee : (payload.recruiter || 'Unassigned');
    const isDirectlyAssigned = targetAssignee && targetAssignee !== 'Unassigned';
    const targetAssigneeRole = payload.assigneeRole || (isDirectlyAssigned ? (payload.team === 'Sales' || payload.creatorRole === 'sales_tl' ? 'marketing_tl' : 'sales_tl') : null);

    const allAttachments = Array.isArray(payload.attachments) ? payload.attachments : [];
    const attachmentsJsonSize = JSON.stringify(allAttachments).length;
    const useChunkedUpload = attachmentsJsonSize > 350 * 1024;

    // Do NOT send string createdAt - let MongoDB/Mongoose set createdAt as Date
    const newTicket = {
      ...payload,
      id: newId,
      status: isDirectlyAssigned ? "In Progress" : "New",
      assignee: targetAssignee,
      assignedRole: targetAssigneeRole,
      assigneeRole: targetAssigneeRole,
      targetTeam: payload.targetTeam || (targetAssigneeRole === 'marketing_tl' ? 'Marketing' : targetAssigneeRole === 'sales_tl' ? 'Sales' : payload.team || 'Marketing'),
      assignedAt: isDirectlyAssigned ? timeStr : null,
      assignedTimestamp: isDirectlyAssigned ? Date.now() : null,
      updatedAt: new Date().toISOString(),
      sla: isDirectlyAssigned ? "24h 00m" : "Pending Assignment",
      slaState: isDirectlyAssigned ? "healthy" : "unassigned",
      created: timeStr,
      createdTimestamp: Date.now(),
      attachments: useChunkedUpload ? [] : allAttachments,
      thread: [
        {
          id: `msg-${Date.now()}`,
          name: payload.createdBy || "Team Lead",
          role: payload.creatorRole === "sales_tl" ? "Sales TL" : "Marketing TL",
          time: timeStr.replace('Today · ', ''),
          text: payload.description,
          mine: true,
        }
      ],
      timeline: [
        {
          id: `evt-${Date.now()}`,
          title: "Ticket Created",
          time: timeStr,
          user: payload.createdBy || "Team Lead",
          role: payload.creatorRole === "sales_tl" ? "Sales TL" : "Marketing TL",
          action: "Created",
          detail: `Ticket created and queued for Process Analyst assignment.`,
        }
      ]
    };

    let savedBackend = null;
    try {
      const res = await fetch(apiUrl('/api/tickets'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTicket),
      });
      if (!res.ok) {
        let errMsg = `Failed to create ticket (${res.status})`;
        try {
          const errJson = await res.json();
          if (errJson?.error) errMsg = errJson.error;
          else if (errJson?.message) errMsg = errJson.message;
        } catch (e) {}
        throw new Error(errMsg);
      }
      savedBackend = await res.json();
    } catch (e) {
      throw e;
    }

    let finalTicket = savedBackend || newTicket;

    if (useChunkedUpload && savedBackend?.id && allAttachments.length > 0) {
      const CHUNK_SIZE = 300 * 1024; // 300KB chunks safely pass Nginx (1MB) & Vercel (4.5MB) limits
      for (let i = 0; i < allAttachments.length; i++) {
        const file = allAttachments[i];
        const dataStr = file?.dataUrl || file?.data || '';
        if (!dataStr) continue;
        const totalChunks = Math.max(1, Math.ceil(dataStr.length / CHUNK_SIZE));
        const uploadId = `att-${Date.now()}-${i}-${Math.random().toString(36).substring(2, 7)}`;

        for (let chunkIdx = 0; chunkIdx < totalChunks; chunkIdx++) {
          const chunkData = dataStr.slice(chunkIdx * CHUNK_SIZE, (chunkIdx + 1) * CHUNK_SIZE);
          const chunkRes = await fetch(apiUrl(`/api/tickets/${savedBackend.id}/attachments/chunk`), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              uploadId,
              name: file.name || 'attachment',
              type: file.type || 'application/octet-stream',
              size: file.size || 0,
              chunkIndex: chunkIdx,
              totalChunks,
              data: chunkData,
            }),
          });
          if (!chunkRes.ok) {
            throw new Error(`Ticket #${savedBackend.id} created, but failed to upload attachment "${file.name}" (${chunkRes.status}).`);
          }
          const chunkJson = await chunkRes.json();
          if (chunkJson?.completed && chunkJson.ticket) {
            finalTicket = chunkJson.ticket;
          }
        }
      }
    }

    const updated = [finalTicket, ...list.filter(t => t.id !== finalTicket.id)];
    saveStoredTickets(updated);
    return finalTicket;
  },

  // Central Assignment by Process Analyst - Starts 24h SLA Timer!
  assign: async (ticketId, assigneeUser, paName = "Amit Verma") => {
    const list = getStoredTickets();
    const now = new Date();
    const timeStr = `Today · ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    const deadline = new Date(Date.now() + 24 * 3600 * 1000);
    const deadlineStr = `Tomorrow · ${deadline.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    const roleId = assigneeUser.role || assigneeUser.roleId || (assigneeUser.name?.includes('Shilp') ? 'marketing_tl' : 'sales_tl');

    const updated = list.map((t) => {
      if (t.id === ticketId) {
        return {
          ...t,
          status: "In Progress",
          assignee: assigneeUser.name,
          assignedRole: roleId,
          assigneeRole: roleId,
          targetTeam: roleId === 'marketing_tl' ? 'Marketing' : 'Sales',
          assignedBy: `${paName} (Process Analyst)`,
          assignedAt: timeStr,
          assignedTimestamp: Date.now(),
          updatedAt: new Date().toISOString(),
          sla: "24h 00m",
          slaState: "healthy",
          slaDeadline: deadlineStr,
          thread: [
            ...(t.thread || []),
            {
              id: `msg-${Date.now()}`,
              name: paName,
              role: "Process Analyst",
              time: timeStr.replace('Today · ', ''),
              text: `Assigned ticket to ${assigneeUser.name} (${assigneeUser.roleName || assigneeUser.role || roleId}). 24-hour SLA countdown starts now.`,
              mine: true,
            }
          ],
          timeline: [
            ...(t.timeline || []),
            {
              id: `evt-${Date.now()}`,
              time: timeStr,
              user: paName,
              role: "Process Analyst",
              action: "Assigned & SLA Started",
              detail: `Ticket assigned to ${assigneeUser.name}. 24-hour resolution SLA activated.`,
            }
          ]
        };
      }
      return t;
    });
    
    const targetTicket = updated.find((t) => t.id === ticketId);
    // Put newly assigned ticket at top of stored tickets
    const reordered = targetTicket ? [targetTicket, ...updated.filter(t => t.id !== ticketId)] : updated;
    saveStoredTickets(reordered);

    // Call dedicated backend assign endpoint asynchronously (non-blocking)
    fetch(apiUrl(`/api/tickets/${ticketId}/assign`), {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        assignee: assigneeUser.name,
        assigneeId: assigneeUser.id || '',
        assigneeEmail: assigneeUser.email || '',
        paName,
        assigneeRole: roleId,
      }),
    }).catch((e) => {
      if (targetTicket) syncToBackend('PUT', `/${ticketId}`, targetTicket);
    });

    return targetTicket;
  },

  // PA Escalation on SLA Breach -> Moves to Manager View
  escalate: async (ticketId, paName = "Amit Verma", reason = "SLA breached and ticket escalated by Process Analyst.") => {
    const list = getStoredTickets();
    const now = new Date();
    const timeStr = `Today · ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    
    const updated = list.map((t) => {
      if (t.id === ticketId) {
        return {
          ...t,
          status: "Escalated",
          escalatedAt: timeStr,
          escalatedBy: `${paName} (Process Analyst)`,
          escalationReason: reason,
          thread: [
            ...(t.thread || []),
            {
              id: `msg-${Date.now()}`,
              name: paName,
              role: "Process Analyst",
              time: timeStr.replace('Today · ', ''),
              text: `⚠️ Escalated to Management: ${reason}`,
              mine: true,
            }
          ],
          timeline: [
            ...(t.timeline || []),
            {
              id: `evt-${Date.now()}`,
              time: timeStr,
              user: paName,
              role: "Process Analyst",
              action: "Escalated",
              detail: `Ticket breached SLA limit and was escalated to Manager by ${paName}.`,
            }
          ]
        };
      }
      return t;
    });

    const targetTicket = updated.find((t) => t.id === ticketId);
    saveStoredTickets(updated);

    // Call dedicated backend escalate endpoint asynchronously (non-blocking)
    fetch(apiUrl(`/api/tickets/${ticketId}/escalate`), {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userName: paName, reason }),
    }).catch((e) => {
      if (targetTicket) syncToBackend('PUT', `/${ticketId}`, targetTicket);
    });

    return targetTicket;
  },

  // PA 1-Day SLA Relaxation (+24 Hours) -> Preserves original breach history!
  relax: async (ticketId, paName = "Amit Verma") => {
    const list = getStoredTickets();
    const now = new Date();
    const timeStr = `Today · ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    const newDeadline = new Date(Date.now() + 24 * 3600 * 1000);
    const deadlineStr = `Tomorrow · ${newDeadline.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    
    const updated = list.map((t) => {
      if (t.id === ticketId) {
        return {
          ...t,
          status: "In Progress",
          slaState: "healthy",
          sla: "24h 00m (Relaxed)",
          slaDeadline: deadlineStr,
          isRelaxed: true,
          relaxationCount: (t.relaxationCount || 0) + 1,
          relaxationGrantedAt: timeStr,
          relaxationGrantedBy: `${paName} (Process Analyst)`,
          breachedAt: t.breachedAt || timeStr, // Preserve original breach timestamp
          thread: [
            ...(t.thread || []),
            {
              id: `msg-${Date.now()}`,
              name: paName,
              role: "Process Analyst",
              time: timeStr.replace('Today · ', ''),
              text: `Granted 1-day (+24h) SLA relaxation. Original breach history preserved in audit log. New deadline: ${deadlineStr}.`,
              mine: true,
            }
          ],
          timeline: [
            ...(t.timeline || []),
            {
              id: `evt-${Date.now()}`,
              time: timeStr,
              user: paName,
              role: "Process Analyst",
              action: "1-Day SLA Relaxation",
              detail: `1-day SLA relaxation granted. Original breach at ${t.breachedAt || timeStr} preserved. New deadline: ${deadlineStr}.`,
            }
          ]
        };
      }
      return t;
    });

    const targetTicket = updated.find((t) => t.id === ticketId);
    saveStoredTickets(updated);

    // Call dedicated backend relax endpoint to fire Extension email
    try {
      await fetch(apiUrl(`/api/tickets/${ticketId}/relax`), {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userName: paName, reason: "1-day extension granted by Process Analyst" }),
      });
    } catch (e) {
      if (targetTicket) syncToBackend('PUT', `/${ticketId}`, targetTicket);
    }

    return targetTicket;
  },

  // Resolve Ticket
  resolve: async (ticketId, userName, userRole = "Team Lead", notes = "") => {
    const list = getStoredTickets();
    const now = new Date();
    const timeStr = `Today · ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    
    const updated = list.map((t) => {
      if (t.id === ticketId) {
        return {
          ...t,
          status: "Resolved",
          resolvedAt: timeStr,
          slaState: "met",
          sla: "Resolved",
          thread: [
            ...(t.thread || []),
            {
              id: `msg-${Date.now()}`,
              name: userName,
              role: userRole,
              time: timeStr.replace('Today · ', ''),
              text: `Marked issue as resolved. Solution implemented and verified.`,
              mine: true,
            }
          ],
          timeline: [
            ...(t.timeline || []),
            {
              id: `evt-${Date.now()}`,
              time: timeStr,
              user: userName,
              role: userRole,
              action: "Resolved",
              detail: `Ticket resolved by ${userName}.`,
            }
          ]
        };
      }
      return t;
    });

    const targetTicket = updated.find((t) => t.id === ticketId);
    saveStoredTickets(updated);

    // Call dedicated backend resolve endpoint asynchronously (non-blocking)
    fetch(apiUrl(`/api/tickets/${ticketId}/resolve`), {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userName, userRole, notes: notes || "Solution implemented and verified." }),
    }).catch((e) => {
      if (targetTicket) syncToBackend('PUT', `/${ticketId}`, targetTicket);
    });

    return targetTicket;
  },

  // Reopen Ticket (7-day window strictly enforced)
  reopen: async (ticketId, userName, userRole = "Team Lead", reason = "Resolution not satisfactory.") => {
    const list = getStoredTickets();
    const existing = list.find((t) => t.id === ticketId);
    if (existing && existing.status === 'Closed') {
      const closedTime = existing.closedAt ? new Date(existing.closedAt).getTime() : 0;
      const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
      if (closedTime && Date.now() - closedTime > SEVEN_DAYS_MS) {
        throw new Error('Reopen window expired. Tickets can only be reopened within 7 days of closure.');
      }
    }

    const now = new Date();
    const timeStr = `Today · ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    const deadline = new Date(Date.now() + 24 * 3600 * 1000);
    const deadlineStr = `Tomorrow · ${deadline.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;

    const updated = list.map((t) => {
      if (t.id === ticketId) {
        return {
          ...t,
          status: "In Progress",
          reopenedAt: timeStr,
          reopenedBy: `${userName} (${userRole})`,
          reopenReason: reason,
          slaState: "healthy",
          sla: "24h 00m",
          slaDeadline: deadlineStr,
          thread: [
            ...(t.thread || []),
            {
              id: `msg-${Date.now()}`,
              name: userName,
              role: userRole,
              time: timeStr.replace('Today · ', ''),
              text: `🔄 Reopened Ticket: ${reason || 'Resolution was not satisfactory. Reopened for further action.'}`,
              mine: true,
            }
          ],
          timeline: [
            ...(t.timeline || []),
            {
              id: `evt-${Date.now()}`,
              time: timeStr,
              user: userName,
              role: userRole,
              action: "Ticket Reopened",
              detail: `Ticket reopened by ${userName} (${userRole}). Reason: ${reason || 'Resolution not satisfactory'}.`,
              type: "reopen",
            }
          ]
        };
      }
      return t;
    });

    const targetTicket = updated.find((t) => t.id === ticketId);
    saveStoredTickets(updated);

    // Sync reopen to backend asynchronously (non-blocking)
    fetch(apiUrl(`/api/tickets/${ticketId}/reopen`), {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userName, userRole, reason }),
    }).catch((e) => console.warn('[reopen] Backend sync warning:', e.message));

    // Create system notification for all relevant users
    try {
      const currentNotifs = getStoredNotifications();
      const newNotif = {
        id: `notif-${Date.now()}`,
        type: 'Breach',
        title: `Ticket ${ticketId} Reopened`,
        detail: `${userName} (${userRole}) reopened ticket "${targetTicket?.title || ticketId}". Reason: ${reason || 'Issue not resolved satisfactorily'}.`,
        time: 'Just now',
        unread: true,
      };
      saveStoredNotifications([newNotif, ...currentNotifs]);
    } catch (e) {}

    return targetTicket;
  },

  // Add Message to thread
  addReply: async (ticketId, userName, userRole, text) => {
    const list = getStoredTickets();
    const now = new Date();
    const timeStr = `${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    
    const updated = list.map((t) => {
      if (t.id === ticketId) {
        return {
          ...t,
          thread: [
            ...(t.thread || []),
            {
              id: `msg-${Date.now()}`,
              name: userName,
              role: userRole,
              time: timeStr,
              text,
              mine: true,
            }
          ],
          timeline: [
            ...(t.timeline || []),
            {
              id: `evt-${Date.now()}`,
              time: `Today · ${timeStr}`,
              user: userName,
              role: userRole,
              action: "Reply Added",
              detail: `${userName} contributed to the continuous thread.`,
            }
          ]
        };
      }
      return t;
    });

    const targetTicket = updated.find((t) => t.id === ticketId);
    saveStoredTickets(updated);

    // Call dedicated backend messages endpoint and sync returned ticket
    const allUsers = getStoredUsers();
    const currentU = allUsers.find((u) => u.name === userName || (u.email && u.email.toLowerCase() === userName.toLowerCase()));
    let resolvedAuthorEmail = currentU?.email;
    if (!resolvedAuthorEmail) {
      try {
        const authUser = JSON.parse(sessionStorage.getItem('authUser') || '{}');
        if (authUser?.email) resolvedAuthorEmail = authUser.email;
      } catch (e) {}
    }

    try {
      const res = await fetch(apiUrl(`/api/tickets/${ticketId}/messages`), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author: userName,
          role: userRole,
          text,
          authorEmail: resolvedAuthorEmail,
        }),
      });
      if (res.ok) {
        const serverTicket = await res.json();
        if (serverTicket && serverTicket.id) {
          const freshList = getStoredTickets().map((t) => (t.id === serverTicket.id ? { ...t, ...serverTicket } : t));
          saveStoredTickets(freshList);
          return serverTicket;
        }
      }
    } catch (e) {
      if (targetTicket) syncToBackend('PUT', `/${ticketId}`, targetTicket);
    }

    return targetTicket;
  },

  // Delete Ticket permanently from MongoDB and Local Cache
  delete: async (ticketId) => {
    try {
      const res = await fetch(apiUrl(`/api/tickets/${ticketId}`), { method: 'DELETE' });
      if (res.ok) console.log(`[Ticket Deleted from DB] ${ticketId}`);
    } catch (e) {
      console.warn('Backend delete sync failed, updating local state', e);
    }
    const list = getStoredTickets().filter((t) => t.id !== ticketId);
    saveStoredTickets(list);
    return true;
  },
};

// API Service Interface for Users connected to MongoDB
export const userApi = {
  list: async () => {
    try {
      const res = await fetch(apiUrl('/api/users'));
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          saveStoredUsers(data);
          return data;
        }
      }
    } catch (e) {}
    return getStoredUsers();
  },

  getActiveSalesTLs: async () => {
    try {
      const res = await fetch(apiUrl('/api/users/sales-tls/active'));
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) return data;
      }
    } catch (e) {}
    try {
      const resAll = await fetch(apiUrl('/api/users?role=sales_tl&status=Active'));
      if (resAll.ok) {
        const data = await resAll.json();
        if (Array.isArray(data)) return data;
      }
    } catch (e) {}
    const list = getStoredUsers();
    return list.filter(
      (u) => (u.role === 'sales_tl' || u.role === 'SALES_TL') && String(u.status || '').toLowerCase() === 'active'
    );
  },

  getActiveDepartmentLeads: async (department) => {
    try {
      const res = await fetch(apiUrl(`/api/users/leads/active?department=${encodeURIComponent(department || '')}`));
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) return data;
      }
    } catch (e) {}
    // Fallback to in-memory/localStorage user list
    const list = getStoredUsers();
    const deptStr = String(department || '').toLowerCase();
    return list.filter((u) => {
      if (String(u.status || '').toLowerCase() !== 'active') return false;
      const uRole = String(u.role || '').toLowerCase();
      if (uRole === 'manager' || uRole === 'process_analyst') return false;
      const uDept = String(u.department || '').toLowerCase();
      const uTeam = String(u.team || '').toLowerCase();
      const uRoleName = String(u.roleName || '').toLowerCase();
      if (/lead/i.test(deptStr)) return uRole === 'lead_tl' || uRole.includes('bd') || uDept.startsWith('lead') || uRoleName.includes('lead');
      if (/sales/i.test(deptStr)) return uRole === 'sales_tl' || /sales/i.test(uDept) || /sales/i.test(uTeam);
      if (/marketing/i.test(deptStr)) return uRole === 'marketing_tl' || /marketing/i.test(uDept) || /marketing/i.test(uTeam);
      return uDept.includes(deptStr) || uTeam.includes(deptStr) || uRoleName.includes(deptStr);
    });
  },

  create: async (user) => {
    try {
      const res = await fetch(apiUrl('/api/users'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user),
      });
      if (res.ok) {
        const saved = await res.json();
        const current = getStoredUsers();
        saveStoredUsers([...current, saved]);
        return saved;
      }
    } catch (e) {}
    const current = getStoredUsers();
    let maxNum = 100;
    const existingIds = new Set(current.map((u) => u.id));
    for (const u of current) {
      const match = (u.id || '').match(/^USR-(\d+)$/i);
      if (match) {
        const n = parseInt(match[1], 10);
        if (n > maxNum) maxNum = n;
      }
    }
    let nextNum = maxNum + 1;
    while (existingIds.has(`USR-${nextNum}`)) {
      nextNum++;
    }
    const newUser = { ...user, id: `USR-${nextNum}` };
    saveStoredUsers([...current, newUser]);
    return newUser;
  },

  update: async (updatedUser) => {
    try {
      const res = await fetch(apiUrl(`/api/users/${updatedUser.id}`), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedUser),
      });
      if (res.ok) {
        const saved = await res.json();
        const list = getStoredUsers().map((u) => u.id === updatedUser.id ? saved : u);
        saveStoredUsers(list);
        return saved;
      }
    } catch (e) {
      console.warn('Backend update user failed, updating local state', e);
    }
    const list = getStoredUsers().map((u) => u.id === updatedUser.id ? updatedUser : u);
    saveStoredUsers(list);
    return updatedUser;
  },

  delete: async (userId) => {
    try {
      const res = await fetch(apiUrl(`/api/users/${userId}`), { method: 'DELETE' });
      if (res.ok) console.log(`[User Deleted from DB] ${userId}`);
    } catch (e) {
      console.warn('Backend delete user failed, updating local state', e);
    }
    const list = getStoredUsers().filter((u) => u.id !== userId);
    saveStoredUsers(list);
    return true;
  },
};

// Real Notification API Service (MongoDB backed with local fallback)
export const notificationApi = {
  list: async () => {
    try {
      const res = await fetch(apiUrl('/api/notifications'));
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          saveStoredNotifications(data);
          return data;
        }
      }
    } catch (e) {}
    return getStoredNotifications();
  },
  markRead: async (id) => {
    try {
      await fetch(apiUrl(`/api/notifications/${id}/read`), { method: 'PATCH' });
    } catch (e) {}
  },
  markAllRead: async () => {
    try {
      await fetch(apiUrl('/api/notifications/read-all'), { method: 'POST' });
    } catch (e) {}
  },
};

export const initialDepartments = [
  {
    id: 'DEP-MKT',
    name: 'Marketing',
    slug: 'marketing',
    roleId: 'marketing_tl',
    roleName: 'Marketing TL',
    description: 'Marketing & Candidate interviews',
    color: '#2563eb',
    status: 'Active',
  },
  {
    id: 'DEP-SALES',
    name: 'Sales',
    slug: 'sales',
    roleId: 'sales_tl',
    roleName: 'Sales TL',
    description: 'Sales & Placement custom issues',
    color: '#0ea5a4',
    status: 'Active',
  },
  {
    id: 'DEP-LEAD',
    name: 'Lead Team',
    slug: 'lead',
    roleId: 'lead_tl',
    roleName: 'Lead TL',
    description: 'Lead generation & Inbound candidate inquiries',
    color: '#8b5cf6',
    status: 'Active',
  },
  {
    id: 'DEP-OPS',
    name: 'Quality & Operations',
    slug: 'quality_ops',
    roleId: 'process_analyst',
    roleName: 'Process Analyst',
    description: 'Central review, governance, and SLA dispatch',
    color: '#f59e0b',
    status: 'Active',
  },
];

const DEPTS_KEY = 'netbounce_depts_v1_live';

export const getStoredDepartments = () => {
  try {
    const data = localStorage.getItem(DEPTS_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {}
  return initialDepartments;
};

export const saveStoredDepartments = (list) => {
  try {
    if (Array.isArray(list)) {
      localStorage.setItem(DEPTS_KEY, JSON.stringify(list));
    }
  } catch (e) {}
};

export const departmentApi = {
  list: async () => {
    try {
      const res = await fetch(apiUrl('/api/departments'));
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          saveStoredDepartments(data);
          return data;
        }
      }
    } catch (e) {}
    return getStoredDepartments();
  },
  create: async (dept) => {
    try {
      const res = await fetch(apiUrl('/api/departments'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dept),
      });
      if (res.ok) {
        const created = await res.json();
        const current = getStoredDepartments();
        saveStoredDepartments([...current, created]);
        return created;
      }
    } catch (e) {}
    const id = `DEP-${Date.now().toString().slice(-4)}`;
    const slug = (dept.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
    const created = {
      ...dept,
      id,
      slug,
      roleId: `${slug}_tl`,
      roleName: dept.roleName || `${dept.name} TL`,
      status: 'Active',
    };
    const current = getStoredDepartments();
    saveStoredDepartments([...current, created]);
    return created;
  },
  delete: async (id) => {
    try {
      const res = await fetch(apiUrl(`/api/departments/${id}`), { method: 'DELETE' });
      if (res.ok) {
        const current = getStoredDepartments().filter((d) => d.id !== id);
        saveStoredDepartments(current);
        return true;
      }
    } catch (e) {}
    const current = getStoredDepartments().filter((d) => d.id !== id);
    saveStoredDepartments(current);
    return true;
  },
};


