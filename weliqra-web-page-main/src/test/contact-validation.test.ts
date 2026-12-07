import { describe, it, expect } from 'vitest';
import { validateContact } from '@/lib/site-config';
const valid={name:'Asha',email:'asha@example.com',phone:'+91 9876543210',service:'Branding & Design',message:'We are planning a brand launch.'};
describe('Contact enquiry validation',()=>{
 it('requires a name',()=>expect(validateContact({...valid,name:''})['name']).toBeDefined());
 it('requires a valid email',()=>expect(validateContact({...valid,email:'not-an-email'})['email']).toBeDefined());
 it('requires a service',()=>expect(validateContact({...valid,service:''})['service']).toBeDefined());
 it('requires a message',()=>expect(validateContact({...valid,message:'  '})['message']).toBeDefined());
 it('accepts a complete enquiry',()=>expect(validateContact(valid)).toEqual({}));
});
