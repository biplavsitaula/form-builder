import { Draggable, Droppable } from '@hello-pangea/dnd';

function FormContainer() {
    return (
        <Droppable key="draggable-2"  droppableId="droppable-2" type="FORM">
            {(provided, snapshot) => (
                <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                >
                    <Draggable draggableId="draggable-2" index={0}>
                        {(provided, snapshot) => (
                            <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                            >
                                <h4>My draggable</h4>
                            </div>
                        )}
                    </Draggable>

                    {provided.placeholder}
                </div>
            )}
        </Droppable>
    );
}

export default FormContainer;