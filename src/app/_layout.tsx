import { NativeTabs } from "expo-router/build/native-tabs/NativeTabs.js";

export default function RootLayout() {
	return <NativeTabs>
		<NativeTabs.Trigger name="index">
			<NativeTabs.Trigger.Label>Accueil</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="categories/index">
        <NativeTabs.Trigger.Label>Catégories</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
	// return <Stack />;
}
