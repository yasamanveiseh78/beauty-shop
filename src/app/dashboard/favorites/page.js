
import { requireUser } from "@/utils/auth-helpers";
import FavoritesPage from "@/components/template/FavoritesPage";

async function Favorites() {
  const user = await requireUser();

  return <FavoritesPage userId={user.id} />;
}

export default Favorites;
