const { parentPort } = import('worker_threads');
const grpc = import('@grpc/grpc-js');


const PROTO_PATH = './calculator.proto';
const GRPC_ADDRESS = 'localhost:50051';

const packageDef = protoLoader.loadSync("calculator.proto");
const calculatorProto = grpc.loadPackageDefinition(packageDefinition).calculator;
const grpcClient = new calculatorProto.Calculator(GRPC_ADDRESS, grpc.credentials.createInsecure());

parentPort.on('message', ({ shape, data }) => {
  switch (shape) {
    case 'persegi':
      grpcClient.CalculateSquareArea({ side: data.side }, (err, response) => {
        parentPort.postMessage({ err, response });
      });
      break;
    case 'persegi-panjang':
      grpcClient.CalculateRectangleArea({ width: data.width, height: data.height }, (err, response) => {
        parentPort.postMessage({ err, response });
      });
      break;
    case 'segitiga':
      grpcClient.CalculateTriangleArea({ base: data.base, height: data.height }, (err, response) => {
        parentPort.postMessage({ err, response });
      });
      break;
    case 'lingkaran':
      grpcClient.CalculateCircleArea({ radius: data.radius }, (err, response) => {
        parentPort.postMessage({ err, response });
      });
      break;
  }
});
