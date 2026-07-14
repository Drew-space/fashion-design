// import { fetchQuery } from "convex/nextjs";
// import { api } from "@/convex/_generated/api";
// import NavbarClient from "./NavbarClient";

// export default async function Navbar() {
//   const categories = await fetchQuery(api.categories.list);

//   const links = [
//     { label: "New Arrivals", href: "/" },
//     { label: "Collections", href: "/" },
//     ...categories.map((c) => ({ label: c.name, href: `/${c.slug}` })),
//     { label: "About", href: "/about" },
//   ];

//   return <NavbarClient links={links} />;
// }

import { fetchQuery } from "convex/nextjs";
import { api } from "@/convex/_generated/api";
import NavbarClient from "./NavbarClient";

export default async function Navbar() {
  const categories = await fetchQuery(api.categories.list);

  const links = [
    { label: "New Arrivals", href: "/" },
    ...categories.map((c) => ({ label: c.name, href: `/${c.slug}` })),
    { label: "My Orders", href: "/account/orders" }, // add this
    { label: "About", href: "/about" },
  ];

  return <NavbarClient links={links} />;
}
