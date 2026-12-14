import {mongooseConnect} from "@/lib/mongoose";
import {Product} from "@/models/Product";
import {Category} from "@/models/Category";

function uniqueCountries(trips, travelType) {
  const countries = [];
  trips.forEach((trip) => {
    if (trip.travelType === travelType && !trip.category && trip.destinationCountry && !countries.includes(trip.destinationCountry)) {
      countries.push(trip.destinationCountry);
    }
  });
  return countries;
}

export default async function handler(req, res) {
  try {
    await mongooseConnect();
    const trips = await Product.find({ status: { $ne: "archived" } })
      .select("destinationCountry travelType category")
      .lean();
    const categories = await Category.find().populate("parent").lean();
    const childrenOf = (parentId) =>
      categories
        .filter((category) => category.parent && String(category.parent._id) === String(parentId))
        .map((category) => ({
          name: category.name,
          href: `/category/${category.slug || category._id}`,
        }));

    const countryItems = (label, travelType) =>
      uniqueCountries(trips, travelType).map((country) => ({
        name: `${label} в ${country}`,
        href: `/destination/${encodeURIComponent(country)}?type=${travelType}`,
      }));

    const roots = categories.filter((category) => !category.parent);
    const byName = (name) => roots.find((category) => category.name === name);
    const vacations = byName("Почивки");
    const excursions = byName("Екскурзии");
    const fixedNames = ["Почивки", "Екскурзии", "Хотели", "Ученически екскурзии", "Специални оферти"];
    const extraRoots = roots.filter((category) => !fixedNames.includes(category.name));

    const menu = [
      {
        name: "Почивки",
        href: "/trips?travelType=vacation",
        items: [...countryItems("Почивки", "vacation"), ...(vacations ? childrenOf(vacations._id) : [])],
      },
      {
        name: "Екскурзии",
        href: "/trips?travelType=excursion",
        items: [...countryItems("Екскурзии", "excursion"), ...(excursions ? childrenOf(excursions._id) : [])],
      },
    ];

    ["Хотели", "Ученически екскурзии", "Специални оферти"].forEach((name) => {
      const root = byName(name);
      if (!root) return;
      const href = name === "Ученически екскурзии" ? "/school-trips" : name === "Хотели" ? "/categories" : "/trips";
      menu.push({ name, href, items: childrenOf(root._id) });
    });

    extraRoots.forEach((root) => {
      menu.push({
        name: root.name,
        href: `/category/${root.slug || root._id}`,
        items: childrenOf(root._id),
      });
    });

    menu.push({ name: "Блог", href: "/blog", items: [] });
    return res.status(200).json(menu);
  } catch (error) {
    console.error("nav api:", error.message);
    return res.status(200).json([{ name: "Блог", href: "/blog", items: [] }]);
  }
}
