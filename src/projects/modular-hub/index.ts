import { defineProject } from '../../lib/factories';
import { modularHubMeta } from './project';
import post01 from './post01';
import post02 from './post02';
import post03 from './post03';
import post04 from './post04';
import post05 from './post05';

export const modularHub = defineProject(modularHubMeta, [
  post01,
  post02,
  post03,
  post04,
  post05,
]);

export default modularHub;
