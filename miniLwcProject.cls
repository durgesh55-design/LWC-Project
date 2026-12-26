<template>
   <lightning-card title="Loops">
       <template for:each={GetNewCases.data} for:item = "ca" >
           <div key={ca.Id} class="slds-m-left_x-large">
               <p class="P1">The Record Id is : {ca.Id}</p>
               <p>The Record Status is : {ca.Status} </p>
               <p>The Record Origin is : {ca.Origin}</p>
               <p>The Record Priority is : {ca.Priority}</p>
               <br><br>


           </div>


       </template>
   </lightning-card>
  
</template>


