import { redirect } from "next/navigation";


const defoleCategoyId = "01";

export default async function Home() {

  redirect(`/category/${defoleCategoyId}`);

}
