<?php
$to='care@shanticare.example'; // EDIT: the email address that should receive messages
function g($k){return trim(strip_tags($_POST[$k]??''));}
if($_SERVER['REQUEST_METHOD']!=='POST'||g('website')!==''){header('Location: contact.html');exit;}
$n=g('name');$p=g('phone');$e=g('email');$m=g('message');
if(!$n||!$p||!$m||(int)g('ans')!==(int)g('a')+(int)g('b')||($e&&!filter_var($e,FILTER_VALIDATE_EMAIL))){header('Location: contact.html?err=1');exit;}
$h='From: noreply@'.preg_replace('/^www\./','',preg_replace('/[^a-z0-9.\-]/i','',$_SERVER['HTTP_HOST']))."\r\n".($e?'Reply-To: '.$e."\r\n":'');
$ok=mail($to,'Website enquiry from '.preg_replace('/[\r\n]+/',' ',$n),"Name: $n\nPhone: $p\nEmail: $e\n\n$m",$h);
header('Location: contact.html?'.($ok?'sent=1':'err=1'));
