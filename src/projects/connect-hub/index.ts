import { defineProject } from '../../lib/factories';
import { connectHubMeta } from './project';
import post01 from './post01';
import post02 from './post02';
import post03 from './post03';
import post04 from './post04';
import post05 from './post05';
import post06 from './post06';
import post07 from './post07';
import post08 from './post08';
import post09 from './post09';
import post10 from './post10';

/**
 * Project 02 — ConnectHub (V2 template).
 *
 * Post numbers (1/N) come from this array's order — add a new post file, import
 * it above, and append it to the list below.
 */
export const connectHub = defineProject(connectHubMeta, [
  post01,
  post02,
  post03,
  post04,
  post05,
  post06,
  post07,
  post08,
  post09,
  post10,
]);

export default connectHub;
