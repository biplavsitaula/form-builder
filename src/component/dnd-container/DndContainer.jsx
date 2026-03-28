import ElementsContainer from '../elements/ElementsContainer'
import FormContainer from '../form/FormContainer'
import { DragDropContext } from '@hello-pangea/dnd';

function DndContainer() {
    return (<div className='flex justify-around'>
        <DragDropContext>
            <ElementsContainer />
            <FormContainer />
        </DragDropContext>
    </div>
    )
}

export default DndContainer