class AISelector {
    
   static async findElement(selectors) {

      for(const selector of selectors)
      {
             
         try{

            const element = await $(selector);

            if(await element.isExisting())
            {
               return element;
            }
         }

         catch(error)
         {
            console.error(`Error finding element with selector: ${selector}. Error: ${error}`);
         }

      } 

      throw new Error(`Element not found using any of the provided selectors: ${selectors.join(', ')}`);
    }






}