import { Issue, Priority, Status } from "@/types";
import { Faker, en } from "@faker-js/faker";

// create a Faker instance with only es data and no en fallback (=> smaller bundle size)
export const faker = new Faker({ locale: [en] });
// used to track issue id
export let globalID = 0;

export function generateId(): number {
  globalID++;
  return globalID;
}

/**
 * fake API calls
 */
export const repo = {
  [Status.BACKLOG]: randomIssues(Status.BACKLOG),
  [Status.TODO]: randomIssues(Status.TODO),
  [Status.IN_PROGRESS]: randomIssues(Status.IN_PROGRESS),
  [Status.DONE]: randomIssues(Status.DONE),
  [Status.CANCELED]: randomIssues(Status.CANCELED),
};

export function randomIssue(status?: string): Issue {
  let keyPriority =
    Object.values(Priority)[
      Math.floor(Math.random() * Object.keys(Priority).length)
    ];
  let keyStatus =
    status ||
    Object.values(Status)[
      Math.floor(Math.random() * Object.keys(Status).length)
    ];
  return {
    id: "GIT-" + generateId(),
    priority: keyPriority,
    description: "",
    status: keyStatus,
    title: faker.lorem.words(20),
    assignee: faker.person.fullName(),
    createdAt: new Date(),
  };
}
export function randomIssues(status: string): Array<Issue> {
  9;
  let numIssues = Math.floor(Math.random() * 10);
  let issues: Array<Issue> = [];
  for (let i = 0; i < numIssues; i++) {
    let issue = randomIssue(status);
    issues.push(issue);
  }
  return issues;
}

export function randomAssignee() {
  return {
    assigneeId: {
      name: faker.person.fullName(),
      avatar: faker.image.avatar(),
    },
  };
}

export function loadIssues() {
  return repo;
}

export function createIssue(issue: Issue) {
  // random id
  issue.id = "GIT-" + generateId();
  issue.createdAt = new Date();
  // set default user
  issue.assignee = "Tuan Nguyen";
  //append issue to corresponding list
  let oldIssues = repo[issue.status];
  oldIssues.push(issue);
  repo[issue.status] = [...oldIssues];
}

export function updateIssueStatusAndPos(
  issueId: string,
  srcStatus: string,
  destStatus: string,
  srcPos: number,
  destPos: number,
) {
  let sourceList: Array<Issue> = repo[srcStatus];
  let destList: Array<Issue> = repo[destStatus];
  debugger;
  if (srcStatus === destStatus) {
    // update one list
    const issues = sourceList.splice(srcPos, 1);
    sourceList.splice(destPos, 0, issues[0]);
    // update data
    repo[srcStatus] = [...sourceList];
  } else {
    const issues = sourceList.splice(srcPos, 1);
    issues[0].status = destStatus;
    destList.splice(destPos, 0, issues[0]);

    // update data
    repo[srcStatus] = [...sourceList];
    repo[destStatus] = [...destList];
  }
}

export function updateIssuePriority(
  issueId: string,
  status: string,
  newPriority: string,
) {
  let list = repo[status];
  list.forEach((issue, index) => {
    if (issue.id === issueId) {
      issue.priority = newPriority;
      issue = { ...issue };
      list[index] = issue;
    }
  });
  // update the whole list
  repo[status] = [...list];
}
export function updateIssueStatus(
  issueId: string,
  status: string,
  newStatus: string,
) {
  if (status === newStatus) return;

  let list = repo[status];
  let pos = 0;
  list.forEach((issue, index) => {
    if (issue.id === issueId) {
      pos = index;
    }
  });

  let issues = list.splice(pos, 1);
  issues[0].status = newStatus;
  // update the whole list
  repo[status] = [...list];

  repo[newStatus].push(issues[0]);
}
