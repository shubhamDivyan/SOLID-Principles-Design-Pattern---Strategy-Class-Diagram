
class TaskManager {
  createTask(name: string) {
    console.log(`Creating task: ${name}`);
  }
}


class EmailService {
  sendEmail(to: string) {
    console.log(`Sending email to ${to}`);
  }
}


const taskManager = new TaskManager();
taskManager.createTask("Write documentation");

const emailService = new EmailService();
emailService.sendEmail("user@example.com");
