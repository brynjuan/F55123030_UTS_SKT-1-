//MODUL 1 client.js 
import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";
import readline from "node:readline/promises";

async function main() {
  const packageDef = protoLoader.loadSync("calculator.proto");
  const grpcObject = grpc.loadPackageDefinition(packageDef).calculator;

  const client = new grpcObject.Calculator(
    "localhost:50051",
    grpc.credentials.createInsecure()
  );

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });


 // Square
  client.CalculateSquareArea({ side: 5 }, (err, response) => {
    if (err) {
      console.error(err);
      return;
    }
    console.log('Area of square:', response.area);
  });

  // Rectangle
  client.CalculateRectangleArea({ width: 4, height: 6 }, (err, response) => {
    if (err) {
      console.error(err);
      return;
    }
    console.log('Area of rectangle:', response.area);
  });

  // Triangle
  client.CalculateTriangleArea({ base: 3, height: 8 }, (err, response) => {
    if (err) {
      console.error(err);
      return;
    }
    console.log('Area of triangle:', response.area);
  });

  // Circle
  client.CalculateCircleArea({ radius: 7 }, (err, response) => {
    if (err) {
      console.error(err);
      return;
    }
    console.log('Area of circle:', response.area);
  });
}


main();


