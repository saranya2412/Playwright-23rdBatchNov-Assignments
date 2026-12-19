/* Create a TypeScript program that defines an enum for 
different application environments and a function to simulate running tests on these environments. */


 enum Environment {
  LOCAL,
  DEVELOPMENT,
  STAGING,
  PRODUCTION
}

function runTests(testType: Environment): void {
    switch (testType) {
        case Environment.LOCAL:
            console.log("Tests are running in Local");
            break;
        case Environment.DEVELOPMENT:
            console.log("Tests are running in Development");
            break;
        case Environment.STAGING:
            console.log("Tests are running in Staging");
            break;
        case Environment.PRODUCTION:
            console.log("Tests are running in Production");
            break;
        default:
            console.log("No Tests are running");
    }
}

runTests(Environment.LOCAL);
runTests(Environment.DEVELOPMENT);
runTests(Environment.STAGING);
runTests(Environment.PRODUCTION);

