<?php
require "db.php";

$name = $_POST['name'];
$desc = $_POST['description'];
$lat  = $_POST['lat'];
$lng  = $_POST['lng'];

$sql = "INSERT INTO markers (name, description, lat, lng)
        VALUES ('$name', '$desc', '$lat', '$lng')";

if (mysqli_query($conn, $sql)) {
    echo "success";
} else {
    echo "error";
}
?>
