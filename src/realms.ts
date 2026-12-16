export const realms=['Overworld','Nether','End','Forge','Unknown'];
export const gates=['top','missions','end','forge','unknown'];
export const colors=['#ffdc76','#ff9265','#d1b5ff','#75f6e0','#ff9ee3'];
export const stops=[
 [['My castle','about'],['Field journal','log'],['Workshop','forge']],
 [['MicroGrid','project-0'],['ROAMNET','project-1'],['BrandGuard','project-2'],['Social Hub','project-3'],['SAE Vault','project-4']],
 [['University','note-0'],['HackSphere','note-1'],['Hackervilla','note-2'],['CodeZen','note-3'],['Today','note-4'],['Contact','contact']],
 [['Inventory','skills'],['MicroGrid Lab','lab'],['Prototypes','experiments']],
 [['Cipher','cipher']]
];
export function realmFor(id:string){
 if(id==='log')return 2;
 const i=gates.indexOf(id);
 return i>=0?i:Math.max(0,stops.findIndex((a,n)=>n!==0&&a.some(([,b])=>b===id)));
}
export const sites=[
 [[-8,1,-6],[0,1,-12],[9,1,-6]],
 [[-10,1,0],[-6,3,-10],[1,1,-13],[8,2,-9],[11,1,1]],
 [[-11,1,1],[-8,3,-8],[-2,1,-13],[5,3,-11],[10,1,-5],[11,1,3]],
 [[-8,1,-5],[0,1,-11],[9,1,-5]],
 [[0,1,-7]]
];
