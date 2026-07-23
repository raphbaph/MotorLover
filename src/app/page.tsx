import { B16ADossier } from "../components/b16a-dossier";
import { b16aReadModel } from "../read-model/b16a";

export default function HomePage() {
  return <B16ADossier model={b16aReadModel} />;
}
