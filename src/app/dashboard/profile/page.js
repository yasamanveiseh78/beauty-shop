
import { requireUser } from "@/utils/auth-helpers";
import ProfilePage from "@/components/template/ProfilePage";

async function Profile() {
  const user = await requireUser();

  return <ProfilePage user={user} />;
}

export default Profile;
