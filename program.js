var findPeakElement = function(nums) {
    var low =0;
    var high = (nums.length-1);
    var mid =  Math.floor(low + (high - low) / 2);
    while(low<high){
        let mid = Math.floor((low + high) / 2);
        if (nums[mid] < nums[mid + 1]) low = mid + 1;
        else high = mid;
    }
    return low;
};
