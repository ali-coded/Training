/** Start page with two buttons: one to the employee site, one to the training department's site. */
export const START = "/";
export const EMPLOYEE_HOME = "/request";
/** Everything under /training is the training department's own site; only the start page links to it. */
export const TRAINING_HOME = "/training";
export const TRAINING_LOGIN = "/training/login";
export const isTrainingSite = (path: string) => path === TRAINING_HOME || path.startsWith(`${TRAINING_HOME}/`);
