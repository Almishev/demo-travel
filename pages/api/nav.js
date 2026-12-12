import {mongooseConnect} from "@/lib/mongoose";
import {Product} from "@/models/Product";
import {Category} from "@/models/Category";
import {dbHasOffers} from "@/lib/offers";
import {buildDemoNav} from "@/data/demoCatalog";

function uniqueCountries(trips, travelType) {
  const countries = [];
  trips.forEach((trip) => {
    if (trip.travelType === travelType && trip.destinationCountry && !countries.includes(trip.destinationCountry)) {
      countries.push(trip.destinationCountry);
    }
  });
  return countries;
}

export default async function handler(req, res) {
  try {
    if (await dbHasOffers()) {
      await mongooseConnect();
      const trips = await Product.find({ status: { $ne: "archived" } })
        .select("destinationCountry travelType")
        .lean();
      const categories = await Category.find().populate("parent").lean();
      const childrenOf = (parentName) =>
        categories
          .filter((category) => category.parent && category.parent.name === parentName)
          .map((category) => ({
            name: category.name,
            href: `/category/${category.slug || category._id}`,
          }));

      const vacations = uniqueCountries(trips, "vacation");
      const excursions = uniqueCountries(trips, "excursion");

      return res.status(200).json([
        {
          name: "Почивки",
          href: "/trips?travelType=vacation",
          items: vacations.map((country) => ({
            name: `Почивки в ${country}`,
            href: `/destination/${encodeURIComponent(country)}?type=vacation`,
          })),
        },
        {
          name: "Екскурзии",
          href: "/trips?travelType=excursion",
          items: excursions.map((country) => ({
            name: `Екскурзии в ${country}`,
            href: `/destination/${encodeURIComponent(country)}?type=excursion`,
          })),
        },
        { name: "Хотели", href: "/categories", items: childrenOf("Хотели") },
        { name: "Ученически екскурзии", href: "/school-trips", items: childrenOf("Ученически екскурзии") },
        { name: "Специални оферти", href: "/trips", items: childrenOf("Специални оферти") },
      ]);
    }
  } catch (error) {
    console.error("nav api:", error.message);
  }

  return res.status(200).json(buildDemoNav());
}
