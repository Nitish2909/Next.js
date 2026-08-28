# What is Next.js ?
**React-based Open-Source Full-Stack Framework**: For building fast, production-ready web.
**Hybrid Rendering**: SSR, SSG, ISR, CSR support.
**Developer-friendly**: Simplified routing, built-in optimizations.
**Developed By**: Vercel

## Difference Between React.js and Next.js :

**1. React**:

```bash
1. A frontend library used to build UI components.

2. React uses external library like "react-router-dom" for Routing.

3. React Support only Client Side Rendering(CSR).Means Page loads in browser -> slower first load.

4. React does not have backend . Need Express / Node separately

5. React have weak SEO(Search Engine Optimization)

6. In React File Structure is Flexible (you decide structure).
```

**2. Next.js**:

```bash
1. A full-stack framework built on React with extra features like routing, backend, and optimization.

2. In Next.js Roting is on file based.Means Routing is automatic in next.js

3. Next.js Supports SSR (Server Side Rendering), SSG (Static Site Generation), ISR

4. Next.js have Built-in API routes. Means Backend + frontend in one project.

5. Next.js have Strong SEO(Search Engine Optimization). Means Better ranking on Google.

6. In Next.js File Structure is Fixed.

```

# Routing in Next.js :
Routing in Next.js is a built-in, file-based system that automatically maps URLs to files and folders, making navigation simple, fast, and efficient without extra libraries.
<br>
No need to manually define routes, Everything works based on files and folders
<br>
In Simple understanding "In Next.js, your file structure decides your website’s URLs."

**In Simple Words we can say that The file you create inside the app or pages folder becomes a route (URL) automatically. **

<b>Always Remember that when you want to create a page in any folder make sure that page name is always "page"</b>

```bash
like this
  
  if folder name is about than page name is page.tsx
```

<br>

<b>Example</b>

```bash
app/about/page.js -> /about
app/contact/page.js -> /contact


app/
 ├── page.js        -> "/"
 ├── about/
 │     └── page.js  -> "/about"


//Here app is a folder that is the main working folder in next.js
   //about is also a folder that is created in app folder.
     //page.js is a file that is created in about folder, so /about is a routes for about page 


```

**Navigation Between Pages**:

Use Link component from next.js

```bash

import Link from 'next/link';

<Link href="/about">Go to About</Link>

```

**Types of Routing in Next.js**

<b>1. Basic Routing :</b>

```bash

//folder structure

app/
 ├── page.js        -> "/"
 ├── about/
 │     └── page.js  -> "/about"


 //Example:

 // app/about/page.js
export default function About() {
  return <h1>About Page</h1>;
}

```
<b>2. Nested Routing :</b>

```bash
app/
 ├── dashboard/
 │     ├── page.js         -> "/dashboard"
 │     ├── settings/
 │     │     └── page.js   -> "/dashboard/settings"


```
<b>3. Dynamic Routing :</b>
<br>
Dynamic Routing allows you to create routes (URLs) that change based on data (like IDs, names, etc.).
<br>

<b>How it Works :</b>

```bash
//1. You use square brackets [ ] in folder names. For Example

app/blog/[id]/page.js

Here, app is a folder that is alrady created at the time of next.js project is created.

blog is a also a folder taht is created under app folder.

[id] is a also a folder that is created under blog folder for Dynamic routing.

page.js is a file that is created under [id] folder. where the code is written.



// 2. Code Example:

export default function Blog({ params }) {
  return <h1>Blog ID: {params.id}</h1>;
}


// 3. URL Output:
/blog/1 -> Blog ID: 1
/blog/100 -> Blog ID: 100

Same file handles all IDs



// 4. Real-Life Use Cases

Dynamic routing is used for:

Product pages -> /product/101
User profiles -> /user/nitish
Blog posts -> /blog/react-hooks

```
# Route groups in next.js:
Route Groups are used to organize files and folders without affecting the URL.
<br>
In simple word we can say that Normally, folder names become part of the URL.
But with route groups, you can group files just for structure, and the folder name will NOT appear in the URL.
<br>

<b>we can create route group by using  parentheses ( ) in folder name.</b>

<br>

Example:

```bash
app/
 ├── (auth)/
 │     ├── login/
 │     │     └── page.js
 │     ├── signup/
 │           └── page.js



 // url : /login
          /signup


```
# Rendering paradigms in Next.js :
Rendering paradigms in Next.js define how and when your web pages are generated and delivered to the user. Understanding them is key to building fast, SEO-friendly, and dynamic applications.
<br>

# 1. Server-Side Rendering (SSR) :
Server-Side Rendering (SSR) is a rendering technique where a web page is generated on the server every time a user requests it, and the fully prepared HTML is sent to the browser.
<br>

<b>How SSR Works :</b>

```bash
1.User visits a page (e.g., /dashboard).

2. Server runs code and fetches data.

3. HTML is generated on the server

4. HTML is sent to browser.

4. React hydrates the page (adds interactivity)

```










