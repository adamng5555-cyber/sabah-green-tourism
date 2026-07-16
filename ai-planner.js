function generatePlan(){


let days =
document.getElementById("days").value;



let budget =
document.getElementById("budget").value;



let interest =
document.getElementById("interest").value;



let result =
document.getElementById(
"planner-result"
);



let plan="";



if(interest=="Nature"){


plan=`

<h2>
🌿 Sabah Nature Escape
</h2>


<h3>
Day 1 - Kota Kinabalu
</h3>

<p>
✔ Sabah State Museum<br>
✔ Signal Hill Observatory<br>
✔ Tanjung Aru Sunset
</p>



<h3>
Day 2 - Kundasang
</h3>

<p>
✔ Kinabalu Park<br>
✔ Desa Dairy Farm<br>
✔ Sosodikon Hill
</p>



<h3>
Day 3 - Ranau
</h3>

<p>
✔ Poring Hot Spring<br>
✔ Kipungit Waterfall
</p>


`;

}



else if(interest=="Island"){


plan=`

<h2>
🏝 Sabah Island Adventure
</h2>


<h3>
Day 1 - Semporna
</h3>

<p>
✔ Arrival<br>
✔ Local seafood experience
</p>



<h3>
Day 2 - Sipadan / Mabul
</h3>

<p>
✔ Island hopping<br>
✔ Snorkelling<br>
✔ Marine conservation
</p>



<h3>
Day 3
</h3>

<p>
✔ Beach activities<br>
✔ Local culture
</p>


`;

}



else if(interest=="Wildlife"){


plan=`

<h2>
🦧 Sabah Wildlife Journey
</h2>


<h3>
Day 1 - Sandakan
</h3>

<p>
✔ Sepilok Orangutan Centre
</p>


<h3>
Day 2 - Kinabatangan River
</h3>

<p>
✔ Wildlife cruise<br>
✔ Bird watching
</p>


<h3>
Day 3 - Conservation Visit
</h3>


<p>
✔ Sun Bear Centre
</p>


`;

}




result.innerHTML=`

<div class="itinerary-card">

${plan}


<hr>


<p>
📅 Trip Duration:
${days} Days
</p>


<p>
💰 Estimated Budget:
RM ${budget}
</p>


<p>
🌱 Sustainable Travel Mode Enabled
</p>


</div>

`;

}