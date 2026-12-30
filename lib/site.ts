/** Everything under /training is the training department's own site; the employee site never links to it. */
export const TRAINING_HOME = "/training";
export const TRAINING_LOGIN = "/training/login";
export const isTrainingSite = (path: string) => path === TRAINING_HOME || path.startsWith(`${TRAINING_HOME}/`);
