import { Box, Tabs, Text } from "@radix-ui/themes";

export default function WeatherBox({ weather }) {
  console.log("weather?", weather);

  const celsius = weather?.main.temp;
  const fahrenheit = celsius !== undefined ? Math.round(celsius * 1.8 + 32) : "";
  return (
    <>
      <div className="weather-box">
        <div>{weather?.name}</div>
        <h2>
          {celsius}°C / {fahrenheit}
        </h2>
        <h3>{weather?.weather[0].description}</h3>
      </div>

      <Tabs.Root defaultValue="account">
        <Tabs.List>
          <Tabs.Trigger value="account">Account</Tabs.Trigger>
          <Tabs.Trigger value="documents">Documents</Tabs.Trigger>
          <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
        </Tabs.List>

        <Box pt="3">
          <Tabs.Content value="account">
            <Text size="2">Make changes to your account.</Text>
          </Tabs.Content>

          <Tabs.Content value="documents">
            <Text size="2">Access and update your documents.</Text>
          </Tabs.Content>

          <Tabs.Content value="settings">
            <Text size="2">Edit your profile or update contact information.</Text>
          </Tabs.Content>
        </Box>
      </Tabs.Root>
    </>
  );
}
