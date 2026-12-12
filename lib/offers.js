import {mongooseConnect} from "@/lib/mongoose";
import {Product} from "@/models/Product";

export async function dbHasOffers() {
  try {
    await mongooseConnect();
    const count = await Product.countDocuments({ status: { $ne: "archived" } });
    return count > 0;
  } catch (error) {
    return false;
  }
}
