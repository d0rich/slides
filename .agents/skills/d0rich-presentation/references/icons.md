# Iconify Icons Workflow

Nikolai Dorofeev's presentations utilize pure vector icons from **Iconify** via the `<DIcon>` / `<Icon>` component registered in [setup/main.ts](file:///Users/d0rich/repos/personal/motivation-pres/setup/main.ts).

---

## 1. Syntax

Use either `icon` or `name` props with standard `prefix:name` identifiers:

```html
<DIcon icon="carbon:code" class="inline mr-1 text-cyan-700" />
<DIcon icon="logos:python" class="inline mr-1.5" />
<DIcon icon="carbon:email" class="inline mr-1" />
```

Size, width, and height can be adjusted using Tailwind text size or width classes:
```html
<DIcon icon="carbon:rocket" class="text-xl text-amber-500" />
```

---

## 2. Searching Icons via API

Before guessing an icon name, search the Iconify public API:

```bash
curl -s "https://api.iconify.design/search?query=briefcase&limit=5" | jq .icons
```

---

## 3. Verifying Icons Before Integration

Always verify that the icon exists (returns HTTP `200`) to prevent runtime 404s:

```bash
curl -s -o /dev/null -w "%{http_code}\n" "https://api.iconify.design/carbon/code.svg"
# Returns: 200
```

Node.js verification one-liner:
```javascript
const https = require('https');
https.get('https://api.iconify.design/carbon/code.svg', res => console.log('Status:', res.statusCode));
```

---

## 4. Curated Presentation Icon Set

All icons in this list have been verified HTTP 200 against the Iconify API:

| Category | Icon Identifier | Visual Meaning |
|---|---|---|
| **Technical** | `carbon:code` | General coding, software |
| | `carbon:terminal` | Shell, back-end development |
| | `carbon:data-base` | Database, storage |
| | `carbon:network-4` | Systems architecture |
| | `logos:python` | Python language |
| | `logos:vue` | Vue.js framework |
| | `logos:docker-icon` | Containers & deployment |
| **Strategy & Management** | `carbon:user-multiple` | Human leadership, team |
| | `carbon:chart-network` | Transversal vision, SI |
| | `carbon:compass` | Adaptability, direction |
| | `carbon:bullhorn` | Decision framing, communication |
| | `carbon:collaborate` | Partnership, immersion |
| **Academic & Career** | `carbon:education` | University, Master MIAGE |
| | `carbon:certificate` | Stability, diplomas |
| | `carbon:rocket` | Ambition, initiative |
| | `carbon:growth` | Solutions, career evolution |
| | `carbon:trophy` | Major achievements |
| | `carbon:task-complete` | Delivery, real outcomes |
| **Contact & Personal** | `carbon:user` | Nikolai Dorofeev avatar |
| | `carbon:location` | Location (Grenoble, France) |
| | `carbon:email` | Contact email |
| | `carbon:earth` | Website (`d0rich.me`) |
| | `carbon:checkmark-filled`| Availability badge |
