//MODUL 1 server.js 
import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";

const packageDef = protoLoader.loadSync("calculator.proto");
const grpcObject = grpc.loadPackageDefinition(packageDef).calculator;

function calculateSquareArea(call, callback) {
  const side = call.request.side;
  callback(null, { area: side * side });
}

function calculateRectangleArea(call, callback) {
  const width = call.request.width;
  const height = call.request.height;
  callback(null, { area: width * height });
}

function calculateTriangleArea(call, callback) {
  const base = call.request.base;
  const height = call.request.height;
  callback(null, { area: 0.5 * base * height });
}

function calculateCircleArea(call, callback) {
  const radius = call.request.radius;
  callback(null, { area: Math.PI * radius * radius });
}

  const server = new grpc.Server();
server.addService(grpcObject.Calculator.service,  {
    CalculateSquareArea: calculateSquareArea,
    CalculateRectangleArea: calculateRectangleArea,
    CalculateTriangleArea: calculateTriangleArea,
    CalculateCircleArea: calculateCircleArea,
  });
server.bindAsync(
  "0.0.0.0:50051",
  grpc.ServerCredentials.createInsecure(),
  () => {
    console.log("gRPC server running on port 50051");
    server.start();
  }
);





// function calculateSquareArea(call, callback) {
//   const side = call.request.side;
//   callback(null, { area: side * side });
// }

// function calculateRectangleArea(call, callback) {
//   const width = call.request.width;
//   const height = call.request.height;
//   callback(null, { area: width * height });
// }

// function calculateTriangleArea(call, callback) {
//   const base = call.request.base;
//   const height = call.request.height;
//   callback(null, { area: 0.5 * base * height });
// }

// function calculateCircleArea(call, callback) {
//   const radius = call.request.radius;
//   callback(null, { area: Math.PI * radius * radius });
// }

// function main() {
//   const server = new grpc.Server();
//   server.addService(calculatorProto.Calculator.service, {
//     CalculateSquareArea: calculateSquareArea,
//     CalculateRectangleArea: calculateRectangleArea,
//     CalculateTriangleArea: calculateTriangleArea,
//     CalculateCircleArea: calculateCircleArea,
//   })