// Configuration file for Interactive CLI Tool Simulator

const simulatorConfig = {
  // Simulator settings
  prompt: 'simulator>',
  helpMessage: `
  Welcome to the Interactive CLI Tool Simulator!
  Type 'help' for available commands.
  `,

  // Command handlers
  commands: {
    help: () => console.log `
      Available commands:
        - echo <message>
        - calc <expression>
        - todo <task>
        - quit
      `,
    echo: (message) => console.log(`Echo: ${message}`),
    calc: (expression) => console.log(`Result: ${eval(expression)}`),
    todo: (task) => console.log(`Added todo: ${task}`),
    quit: () => process.exit(0),
  },

  // Simulator loop
  start: () => {
    console.log(simulatorConfig.helpMessage);
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (input) => {
      const command = input.trim().split(' ')[0];
      const args = input.trim().split(' ').slice(1);
      if (simulatorConfig.commands[command]) {
        simulatorConfig.commands[command](args.join(' '));
      } else {
        console.log(`Unknown command: ${command}`);
      }
      process.stdout.write(`${simulatorConfig.prompt} `);
    });
  },
};

// Start the simulator
simulatorConfig.start();