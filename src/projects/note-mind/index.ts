import { defineProject } from '../../lib/factories';
import { noteMindMeta } from './project';
import post01 from './post01';
import post02 from './post02';
import post03 from './post03';

export const noteMind = defineProject(noteMindMeta, [post01, post02, post03]);

export default noteMind;
