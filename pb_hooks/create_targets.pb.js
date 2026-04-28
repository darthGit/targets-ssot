const createTargets = (e) => {
    e.next(); 
    
    try {
        const res = $os.cmd("bash", "/pb/scripts/create_targets.sh").combinedOutput();
        
        let output = "";
        for (let i = 0; i < res.length; i++) {
            output += String.fromCharCode(res[i]);
        }
        
        console.log("✅ Create targets success:\n" + output);
    } catch (err) {
        console.log("❌ Create targets FAILED: " + err);
    }
};

onRecordAfterCreateSuccess(createTargets, "targets");
onRecordAfterUpdateSuccess(createTargets, "targets");
onRecordAfterDeleteSuccess(createTargets, "targets");