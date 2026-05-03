import { Breadcrumbs } from "@/components/blocks/breadcrumbs/breadcrumbs.tsx";
import { SettingsForm } from "@/components/features/settings/settings.form.tsx";
import { Heading } from "@/components/ui/heading.tsx";

const SettingsPage = () => {
  return (
    <>
      <div className="mb-6">
        <Breadcrumbs
          pages={[{ name: "Settings", href: "/app/settings", current: true }]}
        />
      </div>

      <div className="mb-8">
        <Heading>Settings</Heading>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Customize your application appearance and preferences.
        </p>
      </div>

      <div className="space-y-8">
        <section>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">
            Theme Customization
          </h2>
          <SettingsForm />
        </section>
      </div>
    </>
  );
};

export { SettingsPage };