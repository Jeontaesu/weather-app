import { Button, Flex } from "@radix-ui/themes";

export default function WeatherButton({ cities, setCity }) {
  console.log("cities ", cities);
  return (
    <Flex gap="3">
      <Button size="3" variant="warning" color="crimson" onClick={() => setCity("")}>
        Current Location
      </Button>

      {cities.map((item, index) => (
        <Button size="3" variant="warning" color="crimson" key={index} onClick={() => setCity(item)}>
          {item}
        </Button>
      ))}
    </Flex>
  );
}
