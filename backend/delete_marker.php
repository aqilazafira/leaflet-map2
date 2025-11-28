<?php
require "db.php";

$id = $_POST['id'];

$sql = "DELETE FROM markers WHERE id=$id";

if (mysqli_query($conn, $sql)) {
    echo "deleted";
} else {
    echo "error";
}
?>
