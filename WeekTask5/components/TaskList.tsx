import { Pressable, Text, View } from "react-native";
import { Task } from "../types/Task";
import styles from "../styles";


type Props = {
    tasks: Task[];
    onToggle: (title: string) => void;
    onRemove: (title: string) => void;
};

export default function TaskList({ tasks, onToggle, onRemove }: Props) {
    return (
        <View>
            {tasks.map((task) => (
                <View key={task.title} style={styles.taskRow}>
                    <Pressable 
                        onPress={() => onToggle(task.title)}
                    >
                        <Text style={task.done ? styles.taskDone : styles.taskName}>
                            {task.title}
                        </Text>

                    </Pressable>
                    <Pressable
                        style={styles.removeButton}
                        onPress={() => onRemove(task.title)}
                    >
                    <Text>
                            Remove
                    </Text>
                    </Pressable>
                </View>
            ))}
        </View>
    );
}