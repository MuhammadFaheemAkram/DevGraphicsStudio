import { defineProject } from '../../lib/factories';
import { connectHubMVIMeta } from './project';
import post01 from './post01';
import post02 from './post02';
import post03 from './post03';
import post04 from './post04';

export const connectHubMVI = defineProject(connectHubMVIMeta, [post01, post02, post03, post04]);

export default connectHubMVI;
