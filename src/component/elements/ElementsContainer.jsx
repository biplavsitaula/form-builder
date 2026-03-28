import { Draggable, Droppable } from '@hello-pangea/dnd';
import Input from '../form/Input';

function ElementsContainer() {
    return (
        <>
        <Input/>
            <Droppable key="draggable-1" droppableId="droppable-1" type="ELEMENTS">
                {(provided, snapshot) => (
                    <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                    >
                        <Draggable draggableId="draggable-1" index={0}>
                            {(provided, snapshot) => (
                                <div
                                    ref={provided.innerRef}
                                    {...provided.draggableProps}
                                    {...provided.dragHandleProps}
                                >
                                    {[{ tag: 'input', placeholder: 'Enter email' }, { tag: 'input', placeholder: "Enter password" }, { tag: 'textarea', placeholder: "This is text area." }].map(El => (
                                        <El.tag placeholder={El.placeholder} />
                                    ))}
                                </div>
                            )}
                        </Draggable>

                        {provided.placeholder}
                    </div>
                )}
            </Droppable>
        </>
    );
}

export default ElementsContainer;