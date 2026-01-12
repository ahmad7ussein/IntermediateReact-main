import AppButton from "../ui/AppButton";

export default function C05_AppButtonDemo() {
  return (
    <div className="row">
      <AppButton variant="primary">Primary</AppButton>
      <AppButton variant="outline">Outline</AppButton>
      <AppButton variant="primary" disabled>Disabled</AppButton>
    </div>
  );
}
