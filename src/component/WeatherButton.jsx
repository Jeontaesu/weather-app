import { Button, Flex } from "@radix-ui/themes";

export default function WeatherButton() {
  return (
    <Flex gap="3">
      <Button size="3" variant="soft" color="crimson">
        Current Location
      </Button>
      <Button size="3" variant="soft" color="crimson">
        Paris
      </Button>
      <Button size="3" variant="soft" color="crimson">
        New York
      </Button>
    </Flex>
  );
}
